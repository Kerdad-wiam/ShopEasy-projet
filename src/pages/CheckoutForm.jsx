
import { useState } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { addOrder } from "../features/orders/ordersSlice";
import { clearCart } from "../features/cart/cartSlice";
import { getErrorMessage } from "../api/errors";
import useLocalStorage from "../hooks/useLocalStorage";

export default function CheckoutForm() {
  const [networkError, setNetworkError] = useState("");
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const [form, setForm] = useState({
    nom: "",
    telephone: "",
    adresse: "",
  });
  const [clientName, setClientName] = useLocalStorage("clientName", "");
  const [errors, setErrors] = useState({});
  const [validated, setValidated] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + Number(item.prix) * item.quantite,
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
    setValidated(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.nom.trim()) {
      newErrors.nom = "Le nom est obligatoire.";
    }

    if (!form.telephone.trim()) {
      newErrors.telephone = "Le téléphone est obligatoire.";
    } else if (form.telephone.trim().length < 8) {
      newErrors.telephone = "Numéro de téléphone invalide.";
    }

    if (!form.adresse.trim()) {
      newErrors.adresse = "L'adresse est obligatoire.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setForm({
      nom: "",
      telephone: "",
      adresse: "",
    });

    setErrors({});
    setValidated(false);
  };
  const handleSubmit = async (e) => {
    setNetworkError("");
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await dispatch(
        addOrder({
          client: form.nom,
          telephone: form.telephone,
          adresse: form.adresse,
          lignes: items,
          total: total,
        })
      ).unwrap();
      setClientName(form.nom);
      dispatch(clearCart());
      handleReset();
      setValidated(true);
    } catch (error) {
      setNetworkError(getErrorMessage(error));
    }
  };

  return (

    <div className="checkout-container">
      <h2>Finaliser ma commande</h2>
      {networkError && (
        <p className="error-message">{networkError}</p>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom complet</label>
          <input
            type="text"
            name="nom"
            value={form.nom}
            onChange={handleChange}
          />
          {errors.nom && <p className="error">{errors.nom}</p>}
        </div>

        <div>
          <label>Téléphone</label>
          <input
            type="tel"
            name="telephone"
            value={form.telephone}
            onChange={handleChange}
          />
          {errors.telephone && (
            <p className="error">{errors.telephone}</p>
          )}
        </div>

        <div>
          <label>Adresse</label>
          <textarea
            name="adresse"
            value={form.adresse}
            onChange={handleChange}
          />
          {errors.adresse && (
            <p className="error">{errors.adresse}</p>
          )}
        </div>

        <button type="submit">Valider les informations</button>
        <button type="button" onClick={handleReset}>
          Réinitialiser
        </button>
      </form>

      <section className="order-summary">
        <h3>Récapitulatif de la commande</h3>

        {items.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          <>
            {items.map((item) => (
              <div key={item.id}>
                <p>
                  {item.nom} × {item.quantite}
                  {" — "}
                  {(Number(item.prix) * item.quantite).toFixed(2)} DH
                </p>
              </div>
            ))}

            <h3>Total : {total.toFixed(2)} DH</h3>
          </>
        )}
      </section>

      {validated && (
        <p className="success">
          Informations validées avec succès !
        </p>
      )}
    </div>
  );
}
