import { config } from "dotenv";
import { sql } from "drizzle-orm";

config({ path: ".env.local" });
config();

const photo = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80`;

const description =
  "Cut from carefully sourced materials and finished by hand in small European workshops. A considered piece designed to move through seasons without losing its shape.";
const details = [
  "Made in Italy",
  "Natural, responsibly sourced materials",
  "Dry clean or wipe clean as directed",
  "Complimentary returns within 30 days",
];

const categorySeed = [
  { slug: "women", name: "Women", position: 0 },
  { slug: "men", name: "Men", position: 1 },
  { slug: "bags", name: "Bags", position: 2 },
  { slug: "shoes", name: "Shoes", position: 3 },
  { slug: "accessories", name: "Accessories", position: 4 },
];

const galleryPool = [
  photo("1445205170230-053b83016050"),
  photo("1483985988355-763728e1935b"),
  photo("1556905055-8f358a7a47b2"),
  photo("1441984904996-e0b6ba687e04"),
];

const productSeed = [
  { slug: "wool-overcoat", name: "Wool Overcoat", category: "women", price: 2450, photo: "1490481651871-ab68de25d43d", alt: "Wool overcoat", tag: "New", stock: 8 },
  { slug: "leather-tote", name: "Leather Tote", category: "bags", price: 1890, photo: "1584917865442-de89df76afd3", alt: "Leather tote bag", tag: null, stock: 2 },
  { slug: "tailored-jacket", name: "Tailored Jacket", category: "men", price: 1980, photo: "1591047139829-d91aecb6caea", alt: "Tailored jacket", tag: null, stock: 15 },
  { slug: "tinted-sunglasses", name: "Tinted Sunglasses", category: "accessories", price: 420, photo: "1572635196237-14b3f281503f", alt: "Sunglasses", tag: "New", stock: 0 },
  { slug: "pleated-dress", name: "Pleated Dress", category: "women", price: 1650, photo: "1509631179647-0177331693ae", alt: "Woman in a pleated dress", tag: null, stock: 5 },
  { slug: "court-sneaker", name: "Court Sneaker", category: "shoes", price: 690, photo: "1542291026-7eec264c27ff", alt: "Sneaker", tag: null, stock: 24 },
  { slug: "knit-layer", name: "Knit Layer", category: "men", price: 780, photo: "1434389677669-e08b4cac3105", alt: "Folded knitwear", tag: null, stock: 1 },
  { slug: "evening-coat", name: "Evening Coat", category: "women", price: 3200, photo: "1469334031218-e382a71b716b", alt: "Woman in an evening coat", tag: "Limited", stock: 3 },
];

async function main() {
  // Imported after dotenv so DATABASE_URL is set when src/db/index.ts loads.
  const { db } = await import("./index");
  const { categories, inventory, products } = await import("./schema");

  await db
    .insert(categories)
    .values(categorySeed)
    .onConflictDoUpdate({
      target: categories.slug,
      set: { name: sql`excluded.name`, position: sql`excluded.position` },
    });

  const categoryRows = await db.select().from(categories);
  const categoryId = new Map(categoryRows.map((c) => [c.slug, c.id]));

  for (const [i, p] of productSeed.entries()) {
    const values = {
      slug: p.slug,
      name: p.name,
      categoryId: categoryId.get(p.category)!,
      priceCents: p.price * 100,
      imageUrl: photo(p.photo),
      imageAlt: p.alt,
      galleryUrls: [galleryPool[i % galleryPool.length], galleryPool[(i + 1) % galleryPool.length]],
      tag: p.tag,
      description,
      details,
    };
    const [row] = await db
      .insert(products)
      .values(values)
      .onConflictDoUpdate({ target: products.slug, set: values })
      .returning({ id: products.id });

    await db
      .insert(inventory)
      .values({ productId: row.id, quantity: p.stock })
      .onConflictDoUpdate({
        target: inventory.productId,
        set: { quantity: p.stock, updatedAt: new Date() },
      });
  }

  console.log(`Seeded ${categorySeed.length} categories and ${productSeed.length} products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
