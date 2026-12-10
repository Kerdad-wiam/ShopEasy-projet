import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../features/products/productsSlice";
import { fetchCategories } from "../../features/orders/categories/categoriesSlice";

function AdminProducts() {
  const dispatch = useDispatch();
  const { list: products, status, error } = useSelector(s => s.products);
  const categories = useSelector(s => s.categories.list);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const categoryName = (id) =>
    categories.find(c => Number(c.id) === Number(id))?.nom ?? "—";

  if (status === "loading") return <p>Chargement...</p>;
  if (status === "failed") return <p>Erreur réseau : {error}</p>;

  return (
    <div>
      <h1>Chocolats</h1>
      {error && status !== "failed" && <p className="text-danger">Erreur : {error}</p>}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td><img src={p.image} alt={p.nom} width="50" /></td>
              <td>{p.nom}</td>
              <td>{categoryName(p.categoryId)}</td>
              <td>{p.prix} DH</td>
              <td>{p.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;