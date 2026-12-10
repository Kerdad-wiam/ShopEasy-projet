import { NavLink } from "react-router-dom";

function AdminNav() {
  return (
    <nav className="admin-nav">
      <NavLink to="/admin" end>Tableau de bord</NavLink>
      <NavLink to="/admin/produits">Chocolats</NavLink>
      <NavLink to="/admin/categories">Catégories</NavLink>
      <NavLink to="/admin/commandes">Commandes</NavLink>
    </nav>
  );
}

export default AdminNav;