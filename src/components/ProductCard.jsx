import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <article className="card">
      <Link to={`/produits/${product.id}`}>
        <img src={product.image} alt={product.nom} />
      </Link>
      <div className="card-body">
        <h3>{product.nom}</h3>
        <p>{product.description}</p>
      </div>
      <div className="card-footer">
        <span className="price">dh{Number(product.prix).toFixed(2)}</span>
        <button
          className="add-btn"
          disabled={product.stock === 0}
          onClick={() => dispatch(addToCart(product))}
          aria-label={`Ajouter ${product.nom} au panier`}
        >
          +
        </button>
      </div>
    </article>
  );
}