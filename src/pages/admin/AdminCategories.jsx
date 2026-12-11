import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getErrorMessage } from "../../api/errors";
import useConfirm from "../../hooks/useConfirm";
import {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../features/orders/categories/categoriesSlice";
import CategoryForm from "../../components/CategoryForm";

function AdminCategories() {
  const dispatch = useDispatch();
  const { target, ask, cancel, confirm } = useConfirm();
  const { list: categories, status, error } = useSelector((s) => s.categories);
  const [editing, setEditing] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSubmit = async (category) => {
    setSubmitError(null);

    try {
      if (category.id) {
        await dispatch(updateCategory(category)).unwrap();
      } else {
        await dispatch(addCategory(category)).unwrap();
      }

      setEditing(null);
      return true;
    } catch (err) {
      setSubmitError(getErrorMessage(err));
      return false;
    }
  };

  const handleDelete = (c) => {
    ask(c);
  };

  if (status === "loading") return <p>Chargement...</p>;

  return (
    <div>
      <h1>Catégories</h1>
      {target && (
        <div>
          <p>
            Êtes-vous sûre de vouloir supprimer la catégorie « {target.nom} » ?
          </p>

          <button
            onClick={() => {
              const category = confirm();
              if (category) dispatch(deleteCategory(category.id));
            }}
          >
            Confirmer
          </button>

          <button onClick={cancel}>
            Annuler
          </button>
        </div>
      )}
      {(status === "failed" || submitError) && (
        <p style={{ color: "red" }}>
          Erreur réseau : {submitError || error}
        </p>
      )}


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