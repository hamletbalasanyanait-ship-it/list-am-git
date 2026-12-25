import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SecondPage from "./pages/Second-page";
import ListDelivery from "./pages/ListDelivery"
import Liked from "./pages/Liked";
import Register from "./pages/Register";
import ContactUs from "./pages/ContactUs";
import RealState from "./pages/RealState";
import LIstSell from "./pages/LIstSell";
import Electronics from "./pages/Electronics";
import Services from "./pages/Services";
import Garden from "./pages/Garden";
import Construction from "./pages/Construction";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/help" element={<SecondPage />} />
      <Route path="/delivery" element={<ListDelivery />} />
      <Route path="/sell" element={<LIstSell />} />
      <Route path="/liked" element={<Liked />} />
      <Route path="/register" element={<Register />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/realstate" element={<RealState />} />
      <Route path="/electronics" element={<Electronics />} />
      <Route path="/services" element={<Services />} />
      <Route path="/garden" element={<Garden/>} />
      <Route path="/construction" element={<Construction/>} />
    </Routes>
  );
}