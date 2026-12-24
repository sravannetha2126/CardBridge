import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import BankOffers from "./components/BankOffers";
import WhyChooseUs from "./components/WhyChooseUs";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import Login from "./pages/auth/Login";
import CustomerSignup from "./pages/auth/CustomerSignup";
import CardholderSignup from "./pages/auth/CardholderSignup";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CardholderDashboard from "./pages/cardholder/CardholderDashboard";

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <BankOffers />
      <WhyChooseUs />
      <CallToAction />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/signup/customer"
          element={<CustomerSignup />}
        />

        <Route
          path="/signup/cardholder"
          element={<CardholderSignup />}
        />

        <Route
          path="/customer/dashboard"
          element={<CustomerDashboard />}
        />

        <Route
          path="/cardholder/dashboard"
          element={<CardholderDashboard />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;