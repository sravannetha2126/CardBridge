import { ArrowUpRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full bg-[#F8F7F2] px-8 py-5 flex items-center justify-between border-b border-[#EEECE4]">

      <h1 className="text-2xl font-bold text-[#244C3A]">
        CardBridge<span className="text-[#A5AA83]">.</span>
      </h1>

      <div className="hidden md:flex items-center gap-8 text-sm text-[#252824]">
        <a href="#" className="hover:text-[#244C3A]">Home</a>
        <a href="#how-it-works" className="hover:text-[#244C3A]">How It Works</a>
        <a href="#offers" className="hover:text-[#244C3A]">Explore Offers</a>
        <a href="#about" className="hover:text-[#244C3A]">About Us</a>
        <a href="#contact" className="hover:text-[#244C3A]">Contact</a>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm font-medium">
          Login
        </button>

        <button className="bg-[#244C3A] text-white px-5 py-3 rounded-md flex items-center gap-2 text-sm">
          Get Started
          <ArrowUpRight size={16} />
        </button>
      </div>

    </nav>
  );
}

export default Navbar;