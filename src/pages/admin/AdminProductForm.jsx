import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  fetchProducts,
  addProduct,
  updateProduct,
} from "../../features/products/productsSlice";
import { fetchCategories } from "../../features/orders/categories/categoriesSlice";
import { getErrorMessage } from "../../api/errors";

const empty = {
  nom: "",
  description: "",
  prix: "",
  stock: "",
  image: "",
  categoryId: "",
};

function AdminProductForm() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { list, status } = useSelector((s) => s.products);
  const categories = useSelector((s) => s.categories.list);
  const product = list.find((p) => String(p.id) === id);

  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch, status]);
/* eslint-disable react-hooks/set-state-in-effect */ 
  useEffect(() => {
    if (product) setForm({ ...product, categoryId: String(product.categoryId) });
  }, [product]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.nom.trim()) e.nom = "Nom obligatoire";
    if (!(Number(form.prix) > 0)) e.prix = "Prix invalide";
    if (form.stock === "" || Number(form.stock) < 0) e.stock = "Stock invalide";
    if (!form.categoryId) e.categoryId = "Choisissez une catégorie";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    const data = {
      ...form,
      prix: Number(form.prix),
      stock: Number(form.stock),
      categoryId: Number(form.categoryId),
    };

    try {
      await dispatch(id ? updateProduct(data) : addProduct(data)).unwrap();
      navigate("/admin/products");
    } catch (err) {
      setSubmitError(getErrorMessage(err));
    }
  };

  const handleReset = () => {
    setForm(
      product ? { ...product, categoryId: String(product.categoryId) } : empty
    );
    setErrors({});
    setSubmitError(null);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>{id ? "Modifier le produit" : "Ajouter un produit"}</h1>

      <input name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" />
      {errors.nom && <small className="text-danger">{errors.nom}</small>}

      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />

      <input name="prix" type="number" step="0.01" value={form.prix} onChange={handleChange} placeholder="Prix (DH)" />
      {errors.prix && <small className="text-danger">{errors.prix}</small>}

      <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="Stock" />
      {errors.stock && <small className="text-danger">{errors.stock}</small>}

      <input name="image" value={form.image} onChange={handleChange} placeholder="URL de l'image" />

      <select name="categoryId" value={form.categoryId} onChange={handleChange}>
        <option value="">-- Catégorie --</option>
        {categories.map((c) => (
          <option key={c.id} value={String(c.id)}>{c.nom}</option>
        ))}
      </select>
      {errors.categoryId && <small className="text-danger">{errors.categoryId}</small>}

      {submitError && <p className="text-danger">Erreur : {submitError}</p>}

      <button type="submit">{id ? "Modifier" : "Ajouter"}</button>
      <button type="button" onClick={handleReset}>Réinitialiser</button>
      <button type="button" onClick={() => navigate("/admin/products")}>Annuler</button>
    </form>
  );
}

export default AdminProductForm;