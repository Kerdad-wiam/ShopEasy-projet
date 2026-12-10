import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../features/categories/categoriesSlice";

function AdminCategories() {
  const dispatch = useDispatch();
  const { list: categories, status, error } = useSelector(s => s.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") return <p>Erreur réseau : {error}</p>;

  return (
    <div>
      <h1>Catégories</h1>
      <table className="admin-table">
        <thead>
          <tr><th>ID</th><th>Nom</th></tr>
        </thead>
        <tbody>
          {categories.map(c => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.nom}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminCategories;