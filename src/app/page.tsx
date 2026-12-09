import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Suspense } from "react";
import { collections, editorial, hero } from "@/lib/data";
import { getProducts } from "@/lib/products";

async function NewArrivals() {
  const products = await getProducts();
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        {/* Hero */}
        <section className="relative isolate flex min-h-[70svh] items-end bg-surface lg:min-h-[88svh]">
          <Image
            src={hero.image}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-top"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
          <div className="container-page pb-12 text-canvas md:pb-20">
            <p className="text-label">{hero.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl">{hero.title}</h1>
            <p className="mt-4 max-w-md text-base">{hero.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/women" className="btn btn-inverse">Shop women</Link>
              <Link href="/men" className="btn btn-inverse">Shop men</Link>
            </div>
          </div>
        </section>

        {/* Featured collections */}
        <section className="section container-page">
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2>Featured collections</h2>
            <Link href="/collections" className="link hidden sm:inline-block">View all</Link>
          </div>
          <ul className="grid gap-1 md:grid-cols-3 md:gap-2">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="product-card group relative block">
                  <div className="media-frame aspect-[3/4]">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-canvas">
                      <p className="text-label">{c.eyebrow}</p>
                      <h3 className="mt-2">{c.title}</h3>
                      <span className="link mt-4">Discover</span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Products */}
        <section className="section-sm container-page">
          <div className="mb-10 text-center">
            <p className="text-label text-ink-muted">Selected for you</p>
            <h2 className="mt-3">New arrivals</h2>
          </div>
          <Suspense fallback={<div className="product-grid min-h-96" aria-busy />}>
            <NewArrivals />
          </Suspense>
          <div className="mt-12 text-center">
            <Link href="/new" className="btn btn-outline">Shop all new arrivals</Link>
          </div>
        </section>

        {/* Editorial split */}
        <section className="section bg-surface">
          <div className="container-page grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="media-frame aspect-[4/5] md:aspect-[5/6]">
              <Image
                src={editorial.image}
                alt={editorial.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="max-w-md">
              <p className="text-label text-ink-muted">{editorial.eyebrow}</p>
              <h2 className="mt-4">{editorial.title}</h2>
              <p className="mt-6 text-base text-ink-soft">{editorial.body}</p>
              <Link href="/story" className="link mt-8">Read our story</Link>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="section container-prose text-center">
          <h2>Stay in the know</h2>
          <p className="mt-4 text-ink-soft">
            Be first to hear about new collections and private events.
          </p>
          <form className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end">
            <label className="flex-1 text-left">
              <span className="sr-only">Email address</span>
              <input type="email" required placeholder="Email address" className="field" />
            </label>
            <button type="submit" className="btn">Subscribe</button>
          </form>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
