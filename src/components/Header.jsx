
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { selectCartCount } from "../features/cart/cartSlice";

export default function Header({ onCartClick }) {
  const count = useSelector(selectCartCount);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  const navigate = useNavigate();

  useEffect(() => {
    const updateRole = () => {
      setRole(localStorage.getItem("role"));
    };

    window.addEventListener("auth-change", updateRole);

    return () => {
      window.removeEventListener("auth-change", updateRole);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/login");
  };

  return (
    <header className="header">
      <Link to="/" className="logo">
        <img src="/public/images/logo.png" alt="Veloura" />
      </Link>

      <nav className="nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/mes-commandes">Mes commandes</NavLink>

        {role === "admin" && (
          <NavLink to="/admin">Administration</NavLink>
        )}
      </nav>

      <div className="header-actions">
        <button className="icon-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>

        <button className="icon-btn" onClick={onCartClick}>
          panier ({count})
        </button>

        {!role ? (
          <Link to="/login" className="icon-btn">
            Connexion
          </Link>
        ) : (
          <button className="icon-btn" onClick={handleLogout}>
            Déconnexion
          </button>
        )}
      </div>
    </header>
  );
}
