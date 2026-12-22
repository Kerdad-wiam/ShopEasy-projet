import { NavLink, Outlet } from "react-router-dom";
import AdminNav from "./AdminNav";
import { useTheme } from "../hooks/useTheme";

function AdminLayout() {
    // useContext (via useTheme) : on récupère le thème partagé
    const { theme, toggleTheme } = useTheme();
    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <img style={{"width":"50px" , "height":"50px"}}
                    src="/images/logo.png"
                    alt="Veloura"
                    className="admin-logo"
                />
                <p className="admin-subtitle">Espace admin</p>

                <AdminNav />
                <button className="theme-toggle" onClick={toggleTheme}>
                    {theme === "light" ? "Mode sombre" : "Mode clair"}
                </button>

                <NavLink to="/" className="admin-back">← Retour à la boutique</NavLink>
            </aside>

            <main className="admin-content">
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;