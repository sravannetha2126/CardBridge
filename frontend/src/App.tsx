import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import BankOffers from "./components/BankOffers";
import WhyChooseUs from "./components/WhyChooseUs";

function App() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <BankOffers />
      <WhyChooseUs />
    </div>
  );
}

export default App;