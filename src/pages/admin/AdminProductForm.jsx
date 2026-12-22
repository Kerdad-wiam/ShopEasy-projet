import { useState, useEffect, useReducer, useRef, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ThemeContext } from "../../context/ThemeContext";
import { Link, useNavigate, useParams } from "react-router-dom";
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

// Transforme un produit du store en valeurs de formulaire
// (categoryId en string pour le <select>)
const toForm = (product) =>
    product ? { ...product, categoryId: String(product.categoryId) } : empty;

// Reducer pour gérer les champs du formulaire
function formReducer(state, action) {
    switch (action.type) {
        case "CHANGE":
            return {
                ...state,
                [action.name]: action.value,
            };

        case "RESET":
            return action.payload;

        default:
            return state;
    }
}

/* ------------------------------------------------------------------ */
/* Composant 1 : charge les données et décide quoi afficher            */
/* ------------------------------------------------------------------ */
function AdminProductForm() {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { list, status } = useSelector((s) => s.products);
    const product = id ? list.find((p) => String(p.id) === id) : undefined;

    useEffect(() => {
        if (status === "idle") dispatch(fetchProducts());
        dispatch(fetchCategories());
    }, [dispatch, status]);

    // Mode modification : il faut attendre que le produit soit disponible
    if (id && !product) {
        if (status === "idle" || status === "loading") {
            return <p>Chargement...</p>;
        }
        if (status === "failed") {
            return <p className="text-danger">Impossible de charger les produits.</p>;
        }
        return (
            <div>
                <h1>Produit introuvable</h1>
                <p>Aucun produit ne correspond à l'identifiant « {id} ».</p>
                <Link to="/admin/produits">Retour à la liste des produits</Link>
            </div>
        );
    }

    // key => si l'id change, le formulaire est reconstruit avec les bonnes valeurs
    return <ProductFormInner key={id ?? "new"} product={product} />;
}

/* ------------------------------------------------------------------ */
/* Composant 2 : le formulaire (création + modification)               */
/* ------------------------------------------------------------------ */
function ProductFormInner({ product }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { theme } = useContext(ThemeContext);

    const isEdit = Boolean(product);

    const nomRef = useRef(null);

    useEffect(() => {
        nomRef.current?.focus();
    }, []);
    const categories = useSelector((s) => s.categories.list);

    const [form, dispatchForm] = useReducer(
        formReducer,
        toForm(product)
    );
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState(null);

    const handleChange = (e) => {
        dispatchForm({
            type: "CHANGE",
            name: e.target.name,
            value: e.target.value,
        });
    };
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
            await dispatch(isEdit ? updateProduct(data) : addProduct(data)).unwrap();
            navigate("/admin/produits");
        } catch (err) {
            setSubmitError(getErrorMessage(err));
        }
    };

    const handleReset = () => {
        dispatchForm({
            type: "RESET",
            payload: toForm(product),
        });
        setErrors({});
        setSubmitError(null);
    };

    return (
        <form onSubmit={handleSubmit} data-theme={theme}>
            <h1>{isEdit ? "Modifier le produit" : "Ajouter un produit"}</h1>

            <input ref={nomRef} name="nom" value={form.nom} onChange={handleChange} placeholder="Nom" />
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

            <div className="form-actions">
                <button type="submit">{isEdit ? "Modifier" : "Ajouter"}</button>
            <button type="button" onClick={handleReset}>Réinitialiser</button>
            <button type="button" onClick={() => navigate("/admin/produits")}>Annuler</button>
            </div>

        </form>
    );
}

export default AdminProductForm;