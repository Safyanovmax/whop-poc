import Link from "next/link";
import { products } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">Orbit Community</span>
        <h1>The Discord for people who actually show up.</h1>
        <p className="lede">
          Late-night chats, weekly events, and a crew that logs in because they
          want to — not because a notification said so. Pick a pass to drop in.
        </p>
      </section>

      <div className="product-grid">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="product-card"
          >
            <span className="eyebrow">{product.tagline}</span>
            <h2>{product.name}</h2>
            <span className="price">{product.price.split("·")[0].trim()}</span>
            <p>{product.description}</p>
            <span className="cta">
              {product.kind === "donation" ? "Send a tip" : `Get ${product.name}`} →
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
