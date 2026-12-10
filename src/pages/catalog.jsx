import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductGrid from "../components/ProductGrid";

export default function Catalog() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  if (status === "loading") return <p>Chargement…</p>;
  if (status === "failed") return <p>Erreur : {error}</p>;

  return (
    <section>
      <p className="eyebrow">Collection exclusive</p>
      <h2 className="section-title">Nos Créations</h2>
      <ProductGrid products={list} />
    </section>
  );
}