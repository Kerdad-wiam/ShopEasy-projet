
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import ProductGrid from "../components/ProductGrid";
import { getErrorMessage } from "../api/errors";

export default function Catalog() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.products);

  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  if (status === "loading") return <p>Chargement…</p>;
  if (status === "failed") {
    return <p className="error-message">{getErrorMessage({ message: error })}</p>;
  }

  const categories = [
    { id: 1, nom: "Tablettes" },
    { id: 2, nom: "Bonbons chocolatés" },
  ];

  const filteredProducts = list.filter((product) => {
    const matchCategory =
      category === "all" ||
      Number(product.categoryId) === Number(category);

    const matchPrice =
      maxPrice === "" || Number(product.prix) <= Number(maxPrice);

    return matchCategory && matchPrice;
  });

  return (
    <section>
      <div className="catalog-hero">
        <img className="hero-light" src="/images/hero-light.jpg" alt="Veloura Chocolaterie" />
        <img className="hero-dark" src="/images/hero-dark.jpg" alt="Veloura Chocolaterie" />
        <div className="catalog-hero-texte">
          
          <h2>Le Goût du Bonheur</h2>
          <p>Des Chocolats artisanaux, créés avec passion.</p>
        </div>
      </div>
      <p className="eyebrow">Collection exclusive</p>
      <h2 className="section-title">Nos Créations</h2>

      <div className="filters">
        <label>Catégorie :</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">Toutes les catégories</option>

          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.nom}
            </option>
          ))}
        </select>

        <label>Prix maximum :</label>

        <input
          type="number"
          min="0"
          placeholder="Prix maximum en DH"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <button
          onClick={() => {
            setCategory("all");
            setMaxPrice("");
          }}
        >
          Réinitialiser
        </button>
      </div>

      <ProductGrid products={filteredProducts} />
    </section>
  );
}
