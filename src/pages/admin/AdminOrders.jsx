import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../features/orders/ordersSlice";
import OrderTable from "../../components/OrderTable";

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
      <OrderTable orders={orders} />
    </div>
  );
}

export default AdminOrders;