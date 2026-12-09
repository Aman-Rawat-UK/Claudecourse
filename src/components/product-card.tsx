import Image from "next/image";
import Link from "next/link";
import { formatPrice, imageUrl } from "@/lib/data";
import type { ProductView } from "@/lib/products";

export function ProductCard({ product }: { product: ProductView }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="media-frame">
          <Image
            src={imageUrl(product.image, 800)}
            alt={product.alt}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
          {product.tag && (
            <span className="absolute left-3 top-3 bg-canvas px-2 py-1 text-label">
              {product.tag}
            </span>
          )}
        </div>
        <h3 className="product-card__title font-sans">{product.name}</h3>
        <p className="text-xs text-ink-muted">{product.category}</p>
        <p className="product-card__price">{formatPrice(product.priceCents)}</p>
      </Link>
    </article>
  );
}
