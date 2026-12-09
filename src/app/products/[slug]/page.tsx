import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { formatPrice, getGallery, getStockState } from "@/lib/data";
import { getProduct, getProductSlugs, getRelatedProducts } from "@/lib/products";

export async function generateStaticParams() {
  return (await getProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata(
  props: PageProps<"/products/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = await getProduct(slug);
  return product
    ? { title: `${product.name} | Atelier`, description: product.description }
    : {};
}

const toneClass = {
  in: "bg-success",
  low: "bg-danger",
  out: "bg-ink-muted",
} as const;

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const gallery = getGallery(product);
  const stock = getStockState(product.stock);
  const related = await getRelatedProducts(product);

  return (
    <>
      <SiteHeader />
      <main>
        <div className="container-page grid gap-10 pb-16 pt-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16 lg:pb-24">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-ink-muted lg:col-span-2">
            <ol className="flex flex-wrap gap-2">
              <li><Link href="/" className="link-inline">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={`/${product.categorySlug}`} className="link-inline">{product.category}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">{product.name}</li>
            </ol>
          </nav>

          {/* Gallery: swipe row on mobile, stacked large images on desktop */}
          <div className="scroll-row -mx-[var(--gutter)] px-[var(--gutter)] lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-2 lg:overflow-visible lg:px-0">
            {gallery.map((src, i) => (
              <div
                key={src}
                className={`media-frame w-[85%] sm:w-[60%] lg:w-auto ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <Image
                  src={src}
                  alt={i === 0 ? product.alt : `${product.name}, view ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes={i === 0 ? "(min-width: 1024px) 60vw, 85vw" : "(min-width: 1024px) 30vw, 85vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Info: sticky on desktop */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-label text-ink-muted">{product.category}</p>
            <h1 className="mt-3">{product.name}</h1>
            <p className="mt-4 text-lg">{formatPrice(product.priceCents)}</p>

            <p className="mt-6 flex items-center gap-2 text-sm" role="status">
              <span className={`size-2 rounded-pill ${toneClass[stock.tone]}`} aria-hidden />
              {stock.label}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                className="btn btn-block"
                disabled={product.stock === 0}
              >
                {product.stock === 0 ? "Sold out" : "Add to bag"}
              </button>
              <button type="button" className="btn btn-outline btn-block">
                Add to wishlist
              </button>
            </div>

            <p className="mt-10 text-base text-ink-soft">{product.description}</p>

            <details className="divider mt-8 py-4" open>
              <summary className="text-label cursor-pointer">Details</summary>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-soft">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </details>
            <details className="divider border-b border-line py-4">
              <summary className="text-label cursor-pointer">Shipping and returns</summary>
              <p className="mt-4 text-ink-soft">
                Complimentary standard shipping on orders over $500. Returns accepted within 30 days in original condition.
              </p>
            </details>
          </div>
        </div>

        <section className="section-sm container-page border-t border-line">
          <h2 className="mb-10 text-center">You may also like</h2>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
