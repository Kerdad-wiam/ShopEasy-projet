import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header({ onCartClick }) {
  const count = useSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + i.quantite, 0)
  );

  return (
    <header className="header">
      <Link to="/" className="logo">Veloura</Link>

      <nav className="nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/mes-commandes">Mes commandes</NavLink>
      </nav>

      <div className="header-actions">
        {/* TODO: bouton thème (plus tard) */}
        <button className="icon-btn" onClick={onCartClick}>
          panier ({count})
        </button>
      </div>
    </header>
  );
}