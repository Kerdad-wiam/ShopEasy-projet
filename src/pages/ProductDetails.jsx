
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchProducts } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";
import { getErrorMessage } from "../api/errors";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { list, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const product = list.find((p) => String(p.id) === id);

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") {
  return <p className="error-message">{getErrorMessage({ message: error })}</p>;
}
  if (!product) return <p>Produit introuvable.</p>;

  return (
    <section className="product-details">
      <Link to="/">Retour au catalogue</Link>

      <img src={product.image} alt={product.nom} />

      <h2>{product.nom}</h2>
      <p>{product.description}</p>
      <p>Prix : {Number(product.prix).toFixed(2)} DH</p>
      <p>Stock : {product.stock}</p>

      <button
        disabled={product.stock === 0}
        onClick={() => dispatch(addToCart(product))}
      >
        Ajouter au panier
      </button>
    </section>
  );
}
