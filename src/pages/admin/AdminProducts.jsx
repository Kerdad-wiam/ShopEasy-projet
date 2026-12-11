import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, deleteProduct } from "../../features/products/productsSlice";
import { fetchCategories } from "../../features/orders/categories/categoriesSlice";
import { Link } from "react-router-dom";
import useConfirm from "../../hooks/useConfirm";

function AdminProducts() {
  const dispatch = useDispatch();
  const { target, ask, cancel, confirm } = useConfirm();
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
      {target && (
        <div>
          <p>
            Voulez-vous vraiment supprimer « {target.nom} » ?
          </p>

          <button
            onClick={() => {
              const product = confirm();
              if (product) dispatch(deleteProduct(product.id));
            }}
          >
            Confirmer
          </button>

          <button onClick={cancel}>
            Annuler
          </button>
        </div>
      )}
      {error && status !== "failed" && <p className="text-danger">Erreur : {error}</p>}
      <Link to="/admin/produits/ajout">+ Ajouter un produit</Link>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Actions</th>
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
              <td>
                <Link to={`/admin/produits/${p.id}/edit`}>Modifier</Link>{" "}
                <button onClick={() => ask(p)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminProducts;