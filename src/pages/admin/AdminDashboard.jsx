import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../features/orders/ordersSlice";
import { fetchProducts } from "../../features/products/productsSlice";

function AdminDashboard() {
  const dispatch = useDispatch();

  const orders = useSelector((state) => state.orders.list);
  const products = useSelector((state) => state.products.list);

  useEffect(() => {
    dispatch(fetchOrders());
    dispatch(fetchProducts());
  }, [dispatch]);

  const statistiques = useMemo(() => {
  const commandesParStatut = {
    "en attente": orders.filter(o => o.statut === "en attente").length,
    "expédiée": orders.filter(o => o.statut === "expédiée").length,
    "livrée": orders.filter(o => o.statut === "livrée").length,
  };

  const valeurStock = products.reduce(
    (total, p) => total + Number(p.prix) * Number(p.stock),
    0
  );

  const produitsStockFaible = products.filter(
    p => Number(p.stock) <= 5
  );

  return {
    commandesParStatut,
    valeurStock,
    produitsStockFaible,
  };
}, [orders, products]);

return (
  <div>
    <h1>Tableau de bord</h1>

    <h2>Commandes par statut</h2>
    <p>En attente : {statistiques.commandesParStatut["en attente"]}</p>
    <p>Expédiées : {statistiques.commandesParStatut["expédiée"]}</p>
    <p>Livrées : {statistiques.commandesParStatut["livrée"]}</p>

    <h2>Valeur totale du stock</h2>
    <p>{statistiques.valeurStock} DH</p>

    <h2>Produits en stock faible</h2>
    {statistiques.produitsStockFaible.length === 0 ? (
      <p>Aucun produit en stock faible.</p>
    ) : (
      <ul>
        {statistiques.produitsStockFaible.map((p) => (
          <li key={p.id}>
            {p.nom} — Stock : {p.stock}
          </li>
        ))}
      </ul>
    )}
  </div>
);

}
export default AdminDashboard

