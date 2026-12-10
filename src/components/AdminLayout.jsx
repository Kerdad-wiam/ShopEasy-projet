import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h2 className="admin-logo">ShopEasy</h2>
        <p className="admin-subtitle">Chocolaterie · Espace admin</p>

        <nav>
          <NavLink to="/admin" end>Tableau de bord</NavLink>
          <NavLink to="/admin/produits">Chocolats</NavLink>
          <NavLink to="/admin/categories">Catégories</NavLink>
          <NavLink to="/admin/commandes">Commandes</NavLink>
        </nav>

        <NavLink to="/" className="admin-back">← Retour à la boutique</NavLink>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;