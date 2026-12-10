import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../features/orders/categories/categoriesSlice";
import CategoryForm from "../../components/CategoryForm";

function AdminCategories() {
  const dispatch = useDispatch();
  const { list: categories, status, error } = useSelector((s) => s.categories);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = (category) => {
    if (category.id) {
      dispatch(updateCategory(category));
    } else {
      dispatch(addCategory(category));
    }
    setEditing(null);
  };

  const handleDelete = (c) => {
    if (window.confirm(`Supprimer la catégorie « ${c.nom} » ?`)) {
      dispatch(deleteCategory(c.id));
    }
  };

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") return <p>Erreur réseau : {error}</p>;

  return (
    <div>
      <h1>Catégories</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <CategoryForm
        key={editing ? editing.id : "new"}
        category={editing}
        onSubmit={handleSubmit}
        onCancel={() => setEditing(null)}
      />

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nom}</td>
              <td>
                <button onClick={() => setEditing(c)}>Modifier</button>
                <button onClick={() => handleDelete(c)}>Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminCategories;