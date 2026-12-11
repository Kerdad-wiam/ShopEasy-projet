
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
      "en attente": orders.filter(
        (o) => o.statut === "en attente"
      ).length,

      "expédiée": orders.filter(
        (o) => o.statut === "expédiée"
      ).length,

      "livrée": orders.filter(
        (o) => o.statut === "livrée"
      ).length,
    };

    const valeurStock = products.reduce(
      (total, p) =>
        total + Number(p.prix) * Number(p.stock),
      0
    );

    const produitsStockFaible = products.filter(
      (p) => Number(p.stock) <= 5
    );

    return {
      commandesParStatut,
      valeurStock,
      produitsStockFaible,
      totalCommandes: orders.length,
      totalProduits: products.length,
    };
  }, [orders, products]);

  const maxCommandes = Math.max(
    1,
    ...Object.values(statistiques.commandesParStatut)
  );

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <span className="dashboard-eyebrow">
            VELOURA CHOCOLATERIE
          </span>
          <h1>Tableau de bord</h1>
          <p>Bienvenue dans votre espace d'administration.</p>
        </div>

        <div className="dashboard-date">
          <span>ESPACE ADMIN</span>
          <strong>Gestion de la boutique</strong>
        </div>
      </div>

      <div className="dashboard-welcome">
        <div>
          <span>COLLECTION SIGNATURE</span>
          <h2>L'excellence dans chaque détail.</h2>
          <p>
            Retrouvez ici les statistiques et l'activité
            de votre chocolaterie.
          </p>
        </div>
        <div className="welcome-decoration">V</div>
      </div>

      <section className="stats-grid">

        <div className="stat-card stat-burgundy">
          <div className="stat-top">
            <span>Commandes totales</span>
            <span className="stat-icon">♧</span>
          </div>
          <h2>{statistiques.totalCommandes}</h2>
          <p>Toutes les commandes</p>
        </div>

        <div className="stat-card stat-cream">
          <div className="stat-top">
            <span>Commandes en attente</span>
            <span className="stat-icon">◷</span>
          </div>
          <h2>{statistiques.commandesParStatut["en attente"]}</h2>
          <p>À traiter</p>
        </div>

        <div className="stat-card stat-chocolate">
          <div className="stat-top">
            <span>Valeur du stock</span>
            <span className="stat-icon">◇</span>
          </div>
          <h2>
            {statistiques.valeurStock.toLocaleString("fr-FR")} DH
          </h2>
          <p>Valeur totale des produits</p>
        </div>

        <div className="stat-card stat-gold">
          <div className="stat-top">
            <span>Produits</span>
            <span className="stat-icon">✧</span>
          </div>
          <h2>{statistiques.totalProduits}</h2>
          <p>Produits disponibles</p>
        </div>

      </section>

      <section className="dashboard-panels">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <span>ACTIVITÉ</span>
              <h2>Commandes par statut</h2>
            </div>
            <span className="panel-decoration">✦</span>
          </div>

          <div className="chart-list">

            {[
              {
                label: "En attente",
                value: statistiques.commandesParStatut["en attente"],
                color: "bar-burgundy",
              },
              {
                label: "Expédiées",
                value: statistiques.commandesParStatut["expédiée"],
                color: "bar-gold",
              },
              {
                label: "Livrées",
                value: statistiques.commandesParStatut["livrée"],
                color: "bar-chocolate",
              },
            ].map((item) => (
              <div className="chart-item" key={item.label}>
                <div className="chart-info">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>

                <div className="chart-track">
                  <div
                    className={`chart-fill ${item.color}`}
                    style={{
                      width: `${(item.value / maxCommandes) * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}

          </div>
        </div>

        <div className="dashboard-panel stock-panel">
          <div className="panel-heading">
            <div>
              <span>INVENTAIRE</span>
              <h2>Stock faible</h2>
            </div>
            <span className="stock-count">
              {statistiques.produitsStockFaible.length}
            </span>
          </div>

          {statistiques.produitsStockFaible.length === 0 ? (
            <div className="stock-empty">
              <span>✧</span>
              <h3>Tout est en ordre !</h3>
              <p>Aucun produit en stock faible.</p>
            </div>
          ) : (
            <div className="stock-list">
              {statistiques.produitsStockFaible.map((p) => (
                <div className="stock-item" key={p.id}>
                  <div>
                    <strong>{p.nom}</strong>
                    <span>Stock disponible</span>
                  </div>
                  <span className="stock-badge">
                    {p.stock} unités
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </section>

      <div className="dashboard-footer">
        <span>VELOURA CHOCOLATERIE</span>
        <span>Le goût du bonheur.</span>
      </div>

    </div>
  );
}

export default AdminDashboard;
