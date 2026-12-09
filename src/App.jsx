
import { useEffect, useState } from "react";
import {
  getProducts,
  getCategories
} from "./features/products/productsSlice";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // recupperer tous les donnees depuis API
  useEffect(() => {
    getProducts()
      .then(data => setProducts(data))
      .catch(error => console.log(error));

    getCategories()
      .then(data => setCategories(data))
      .catch(error => console.log(error));
  }, []);

  // Filtrer les produits selon la catégorie
  const filteredProducts = selectedCategory === null
    ? products
    : products.filter(
        product =>
          Number(product.categoryId) === Number(selectedCategory)
      );

  return (
    <div>
      <h1>ShopEasy</h1>

      <h2>Categories</h2>

      <button onClick={() => setSelectedCategory(null)}>
        Tous
      </button>

      {categories.map(category => (
        <button
          key={category.id}
          onClick={() => setSelectedCategory(category.id)}
        >
          {category.nom}
        </button>
      ))}

      <h2>Products</h2>

      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => (
          <div key={product.id}>
            <h3>{product.nom}</h3>
            <p>{product.description}</p>
            <p>{product.prix} DH</p>
          </div>
        ))
      ) : (
        <p>Aucun produit trouvé.</p>
      )}
    </div>
  );
}

export default App;
