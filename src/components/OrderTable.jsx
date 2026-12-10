
import { useDispatch } from "react-redux";
import { updateOrderStatus } from "../features/orders/ordersSlice";

function OrderTable({ orders }) {
  const dispatch = useDispatch();

  const handleStatusChange = (id, statut) => {
    dispatch(updateOrderStatus({ id, statut }));
  };

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th>N°</th>
          <th>Client</th>
          <th>Date</th>
          <th>Articles</th>
          <th>Total</th>
          <th>Statut</th>
        </tr>
      </thead>

      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.id}</td>
            <td>{o.client || o.nom}</td>
            <td>{o.date}</td>
            <td>{(o.lignes || o.items || []).length}</td>
            <td>{o.total} DH</td>
            <td>
              <select
                value={o.statut}
                onChange={(e) =>
                  handleStatusChange(o.id, e.target.value)
                }
              >
                <option value="en attente">En attente</option>
                <option value="expédiée">Expédiée</option>
                <option value="livrée">Livrée</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default OrderTable;
