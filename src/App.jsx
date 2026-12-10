import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Catalog from "./pages/catalog";
import AdminLayout from "./components/AdminLayout";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminOrders from "./pages/admin/AdminOrders";
import ProtectedRoute from "./components/ProtectedRoute";
import ProductDetails from "./pages/ProductDetails";
import { useState } from "react";
import CartDrawer from "./components/cartDrawer";
import CheckoutForm from "./pages/CheckoutForm";
import MesCommandes from "./pages/MesCommandes";
export default function App() {
const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <>
      <Header onCartClick={() => setIsCartOpen(true)} /> 
      <Routes>
        <Route path="/mes-commandes" element={<MesCommandes />} />
        <Route path="/commande" element={<CheckoutForm />} />
        <Route path="/" element={<Catalog />} />
        <Route path="/produits/:id" element={<ProductDetails />}
        
         />

        {/* //Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<p>Tableau de bord (à venir)</p>} />
          <Route path="produits" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="commandes" element={<AdminOrders />} />
          
        </Route>
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<p>Tableau de bord (à venir)</p>} />
          <Route path="produits" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="commandes" element={<AdminOrders />} />
        </Route>

        {/* //404 */}
        <Route path="*" element={<h2>404</h2>} />
      </Routes>
      <CartDrawer
  isOpen={isCartOpen}
  onClose={() => setIsCartOpen(false)}
/>
    </>
  );
}







