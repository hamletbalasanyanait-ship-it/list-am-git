import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SecondPage from "./pages/Second-page";
import ListDelivery from "./pages/ListDelivery"
import Liked from "./pages/Liked";


import LIstSell from "./pages/LIstSell";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/help" element={<SecondPage />} />
      <Route path="/delivery" element={<ListDelivery />} />
      <Route path="/sell" element={<LIstSell />} />
      <Route path="/liked" element={<Liked />} />
    </Routes>
  );
}