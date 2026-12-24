import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Explore Offers", href: "#offers" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EEECE4] bg-[#F8F7F2]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" className="text-2xl font-extrabold tracking-tight text-[#244C3A]">
          CARDBRIDGE
          <span className="text-[#A5AA83]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#252824] transition-colors hover:text-[#244C3A]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href="/login"
            className="text-sm font-semibold text-[#252824] hover:text-[#244C3A]"
          >
            Login
          </a>

          <a
            href="#get-started"
            className="flex items-center gap-2 rounded-md bg-[#244C3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#193729]"
          >
            Get Started
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#244C3A] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-[#EEECE4] bg-[#F8F7F2] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-[#252824]"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#login"
              onClick={() => setIsOpen(false)}
              className="text-sm font-semibold text-[#252824]"
            >
              Login
            </a>

            <a
              href="#get-started"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-md bg-[#244C3A] px-5 py-3 text-sm font-semibold text-white"
            >
              Get Started
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;