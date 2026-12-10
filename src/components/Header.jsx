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
        {/* Bouton thème: Safae t-3tik ThemeContext */}
        <button className="cart-btn" onClick={onCartClick}>
          🛒 ({count})
        </button>
      </div>
    </header>
  );
}