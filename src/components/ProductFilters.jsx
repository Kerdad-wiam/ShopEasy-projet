export default function ProductFilters({
  categories,
  category,
  min,
  max,
  onChange,
  onReset,
}) {
  return (
    <div className="filters">
      <select
        value={category}
        onChange={(e) => onChange("category", e.target.value)}
        aria-label="Catégorie"
      >
        <option value="">Toutes les catégories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nom}
          </option>
        ))}
      </select>

      <input
        type="number"
        min="0"
        placeholder="Prix min"
        value={min}
        onChange={(e) => onChange("min", e.target.value)}
      />
      <input
        type="number"
        min="0"
        placeholder="Prix max"
        value={max}
        onChange={(e) => onChange("max", e.target.value)}
      />

      <button className="btn-link" onClick={onReset}>
        Réinitialiser
      </button>
    </div>
  );
}