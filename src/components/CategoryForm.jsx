import { useState, useEffect, useRef } from "react";

export default function CategoryForm({ category, onSubmit, onCancel }) {
  const [nom, setNom] = useState(category ? category.nom : "");
  const [erreur, setErreur] = useState("");
  const inputRef = useRef(null);

  // Focus automatique sur le champ (pas de setState ici)
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit =async(e) => {
    e.preventDefault();
    const valeur = nom.trim();

    if (valeur.length < 2) {
      setErreur("Le nom doit contenir au moins 2 caractères.");
      return;
    }

    const success = await onSubmit({ ...category, nom: valeur });

if (success) {
  setNom("");
  setErreur("");
}
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{category ? "Modifier la catégorie" : "Ajouter une catégorie"}</h2>
      <input
        ref={inputRef}
        type="text"
        placeholder="Nom de la catégorie"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      {erreur && <p style={{ color: "red" }}>{erreur}</p>}
      <button type="submit">{category ? "Enregistrer" : "Ajouter"}</button>
      {category && (
        <button type="button" onClick={onCancel}>
          Annuler
        </button>
      )}
    </form>
  );
}