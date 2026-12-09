const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${w}`;

export type Collection = {
  slug: string;
  title: string;
  eyebrow: string;
  image: string;
  alt: string;
};

export const navLinks = [
  { label: "Women", href: "/women" },
  { label: "Men", href: "/men" },
  { label: "Bags", href: "/bags" },
  { label: "Shoes", href: "/shoes" },
  { label: "Accessories", href: "/accessories" },
];

export const hero = {
  eyebrow: "Autumn / Winter",
  title: "The Season of Quiet Tailoring",
  body: "Considered silhouettes and enduring fabrics, made to be worn for years.",
  image: img("1539109136881-3be0616acf4b", 2000),
  alt: "Model in a tailored coat against a neutral backdrop",
};

export const collections: Collection[] = [
  {
    slug: "outerwear",
    title: "Outerwear",
    eyebrow: "New arrivals",
    image: img("1551028719-00167b16eac5"),
    alt: "Structured jacket on a model",
  },
  {
    slug: "handbags",
    title: "Handbags",
    eyebrow: "Iconic shapes",
    image: img("1548036328-c9fa89d128fa"),
    alt: "Leather handbag on a plain surface",
  },
  {
    slug: "footwear",
    title: "Footwear",
    eyebrow: "Step into the season",
    image: img("1543163521-1bf539c55dd2"),
    alt: "Pair of heeled shoes",
  },
];

export const editorial = {
  eyebrow: "The Atelier",
  title: "Made slowly, worn for a lifetime",
  body: "Every piece begins with the material. We work with small mills and family workshops to cut, stitch and finish garments by hand.",
  image: img("1441984904996-e0b6ba687e04", 1400),
  alt: "Boutique interior with garments on rails",
};

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(cents / 100);

/** Sizes a stored base image URL (no `w=` param) for rendering. */
export const imageUrl = (base: string, w: number) => `${base}&w=${w}`;

export const getGallery = (p: { image: string; gallery: string[] }) => [
  imageUrl(p.image, 1400),
  ...p.gallery.map((g) => imageUrl(g, 1200)),
];

export const getStockState = (stock: number) =>
  stock === 0
    ? { label: "Out of stock", tone: "out" as const }
    : stock <= 3
      ? { label: `Low stock: only ${stock} left`, tone: "low" as const }
      : { label: "In stock", tone: "in" as const };
