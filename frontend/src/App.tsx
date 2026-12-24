import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import BankOffers from "./components/BankOffers";
import WhyChooseUs from "./components/WhyChooseUs";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

function App() {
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

export default App;