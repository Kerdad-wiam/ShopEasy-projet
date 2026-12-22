import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    // Vérifier les mots de passe
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas !");
      return;
    }

    // Récupérer les comptes déjà enregistrés
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Vérifier si l'email existe déjà
    const userExists = users.some((user) => user.email === email);

    if (userExists) {
      setError("Cet email existe déjà !");
      return;
    }

    // Créer le nouveau compte
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      role: "client"
    };

    // Ajouter le compte à la liste
    users.push(newUser);

    // Enregistrer les comptes
    localStorage.setItem("users", JSON.stringify(users));

    // Connecter le client
    localStorage.setItem("role", "client");
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    window.dispatchEvent(new Event("auth-change"));

    navigate("/");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSignup}>
        <h2>Créer un compte</h2>

        <label>Nom complet</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <label>Confirmer le mot de passe</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit">Créer mon compte</button>

        <p>
          Vous avez déjà un compte ?
          <Link to="/login"> Se connecter</Link>
        </p>
      </form>
    </div>
  );
}