import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../features/orders/ordersSlice";

function AdminOrders() {
  const dispatch = useDispatch();
  const { list: orders, status, error } = useSelector(s => s.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") return <p>Erreur réseau : {error}</p>;

  return (
    <div>
      <h1>Commandes</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>N°</th><th>Client</th><th>Date</th><th>Articles</th><th>Total</th><th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.client}</td>
              <td>{o.date}</td>
              <td>{o.lignes?.length ?? 0}</td>
              <td>{o.total} DH</td>
              <td>{o.statut}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminOrders;