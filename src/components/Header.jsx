import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { selectCartCount } from "../features/cart/cartSlice";

export default function Header({ onCartClick }) {
  const count = useSelector(selectCartCount);
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <header className="header">

      <Link to="/" className="logo">
        <img src="/public/images/logo.png" alt="Veloura" />
      </Link>

      <nav className="nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/mes-commandes">Mes commandes</NavLink>
      </nav>

      <div className="header-actions">
        {<button className="icon-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>}
        <button className="icon-btn" onClick={onCartClick}>
          panier ({count})
        </button>
      </div>
    </header>
  );
}