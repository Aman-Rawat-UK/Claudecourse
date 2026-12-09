import { asc, desc, eq, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "@/db";
import { categories, inventory, products } from "@/db/schema";

export type ProductView = {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  priceCents: number;
  /** Base image URL without a width; size it with `imageUrl()`. */
  image: string;
  alt: string;
  gallery: string[];
  tag: string | null;
  stock: number;
  description: string;
  details: string[];
};

const productColumns = {
  slug: products.slug,
  name: products.name,
  category: categories.name,
  categorySlug: categories.slug,
  priceCents: products.priceCents,
  image: products.imageUrl,
  alt: products.imageAlt,
  gallery: products.galleryUrls,
  tag: products.tag,
  stock: sql<number>`coalesce(${inventory.quantity}, 0)`.mapWith(Number),
  description: products.description,
  details: products.details,
};

const productQuery = () =>
  db
    .select(productColumns)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .leftJoin(inventory, eq(inventory.productId, products.id));

export async function getProducts(): Promise<ProductView[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productQuery().orderBy(asc(products.id));
}

export async function getProduct(slug: string): Promise<ProductView | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product:${slug}`);
  const [row] = await productQuery().where(eq(products.slug, slug)).limit(1);
  return row ?? null;
}

/** Other products, same category first. */
export async function getRelatedProducts(
  product: Pick<ProductView, "slug" | "categorySlug">,
  limit = 4,
): Promise<ProductView[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return productQuery()
    .where(ne(products.slug, product.slug))
    .orderBy(desc(eq(categories.slug, product.categorySlug)), asc(products.id))
    .limit(limit);
}

export async function getProductSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const rows = await db.select({ slug: products.slug }).from(products);
  return rows.map((r) => r.slug);
}

export async function getCategories() {
  "use cache";
  cacheLife("hours");
  cacheTag("categories");
  return db.select().from(categories).orderBy(asc(categories.position));
}
