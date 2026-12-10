
import { useDispatch } from "react-redux";
import {
  updateQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <div>
        <h3>{item.nom}</h3>
        <p>{Number(item.prix).toFixed(2)} DH</p>
      </div>

      <div className="cart-item-actions">
        <button
          onClick={() =>
            dispatch(
              updateQuantity({
                id: item.id,
                quantite: item.quantite - 1,
              })
            )
          }
          disabled={item.quantite <= 1}
        >
          -
        </button>

        <span>{item.quantite}</span>

        <button
          onClick={() =>
            dispatch(
              updateQuantity({
                id: item.id,
                quantite: item.quantite + 1,
              })
            )
          }
        >
          +
        </button>

        <button onClick={() => dispatch(removeFromCart(item.id))}>
          Supprimer
        </button>
      </div>
    </div>
  );
}
