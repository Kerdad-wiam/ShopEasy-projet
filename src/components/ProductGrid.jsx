import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (products.length === 0) return <p>Aucun produit trouvé.</p>;

  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}