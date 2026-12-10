
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import CartItem from "./cartItems";
import { selectCartTotal } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

export default function CartDrawer({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

 const total = useSelector(selectCartTotal);

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>Fermer ✕</button>

        <h2>Mon panier</h2>

        {items.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <h3>Total : {total.toFixed(2)} DH</h3>
            <Link to="/commande" onClick={onClose}>
  <button>Passer la commande</button>
</Link>

            <button onClick={() => dispatch(clearCart())}>
              Vider le panier
            </button>
          </>
        )}
      </aside>
    </div>
  );
}
