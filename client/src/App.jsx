import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import Services from "./Pages/Services";
import CropRecommendations from "./Pages/CropRecommendations";
import Nutrition from "./Pages/Nutrition";
export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/croprecommendation" element={<CropRecommendations />} />
        <Route path="/nutrition" element={<Nutrition />} />
      </Routes>

      <Footer />
    </Router>
  );
}
