import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../context/ThemeContext";

export default function Header({ onCartClick }) {
  const count = useSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + i.quantite, 0)
  );
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <Link to="/" className="logo">Veloura</Link>

      <nav className="nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/mes-commandes">Mes commandes</NavLink>
      </nav>

      <div className="header-actions">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          aria-label="Changer le thème"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
        <button className="icon-btn" onClick={onCartClick}>
          panier ({count})
        </button>
      </div>
    </header>
  );
}