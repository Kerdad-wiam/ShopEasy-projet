import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import useLocalStorage from "../hooks/useLocalStorage";
import { fetchOrders, deleteOrder } from "../features/orders/ordersSlice";

export default function MesCommandes() {
  const dispatch = useDispatch();
  const [clientName] = useLocalStorage("clientName", "");

  const { list, status, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchOrders());
    }
  }, [status, dispatch]);

  const myOrders = list.filter(
  (order) => (order.client || order.nom) === clientName
);
  const handleCancel = (id) => {
    if (window.confirm("Voulez-vous annuler cette commande ?")) {
      dispatch(deleteOrder(id));
    }
  };

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") return <p>Erreur : {error}</p>;

  return (
    <section>
      <h2>Mes commandes</h2>

      {myOrders.length === 0 ? (
        <p>Aucune commande trouvée.</p>
      ) : (
        myOrders.map((order) => (
          <div key={order.id} className="order-card">
            <h3>Commande #{order.id}</h3>
            <p>Date : {order.date}</p>
            <p>Total : {order.total} DH</p>
            <p>Statut : {order.statut}</p>

            {order.statut === "en attente" && (
              <button onClick={() => handleCancel(order.id)}>
                Annuler
              </button>
            )}
          </div>
        ))
      )}
    </section>
  );
}