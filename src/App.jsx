import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Catalog from "./pages/catalog";
import AdminLayout from "./components/AdminLayout";

export default function App() {
  return (
    <>
      <Header onCartClick={() => { }} />
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="*" element={<h2>404</h2>} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<p>Tableau de bord (à venir)</p>} />
        </Route>
      </Routes>
    </>
  );
}



