import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { WhopCheckout } from "@/components/WhopCheckout";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

type Props = { params: { slug: string } };

export default function ProductPage({ params }: Props) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  return (
    <>
      <Link href="/" className="back">
        ← Back to all products
      </Link>
      <div className="product-layout">
        <div className="product-info">
          <span className="eyebrow">{product.tagline}</span>
          <h1>{product.name}</h1>
          <p className="price-tag">{product.price}</p>
          <p className="description">{product.description}</p>
          <ul className="features">
            {product.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="product-checkout">
          <WhopCheckout planId={product.planId} />
        </div>
      </div>
    </>
  );
}
