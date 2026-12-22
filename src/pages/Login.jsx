
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (
      email === "admin@shopeasy.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("role", "admin");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/admin");
    } 
    else if (
      email === "client@shopeasy.com" &&
      password === "client123"
    ) {
      localStorage.setItem("role", "client");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/");
    } 
    else {
      setError("Email ou mot de passe incorrect !");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Connexion</h2>

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit">Se connecter</button>

        <p>
          Vous n'avez pas de compte ?
          <Link to="/signup"> Créer un compte</Link>
        </p>
      </form>
    </div>
  );
}
