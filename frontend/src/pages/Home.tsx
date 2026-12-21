import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import SupportedBanks from "../components/SupportedBanks";
import WhyCardBridge from "../components/WhyCardBridge";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
      <SupportedBanks />
      <WhyCardBridge />
      <CallToAction />
      <Footer />
    </>
  );
}

export default Home;
