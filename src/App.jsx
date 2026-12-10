import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Catalog from "./pages/catalog";

export default function App() {
  return (
    <>
      <Header onCartClick={() => {}} />
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="*" element={<h2>404</h2>} />
      </Routes>
    </>
  );
}