import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
function App() {
  return (
    <div className="min-h-screen bg-[#F8F7F2]">
      <Navbar />

      <main className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#A5AA83]">
            Verified Cardholder Marketplace
          </p>

          <h1 className="text-5xl font-bold text-[#244C3A]">
            Welcome to CardBridge
          </h1>

          <p className="mt-4 text-lg text-[#252824]">
            Your Next Purchase Deserves a Better Deal.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;