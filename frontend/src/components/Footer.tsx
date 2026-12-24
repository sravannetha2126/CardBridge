import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="border-t border-[#EEECE4] bg-white px-6 pt-16 pb-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 md:grid-cols-4">

          {/* Brand */}
          <div className="md:col-span-2">
            <a
              href="#home"
              className="text-2xl font-extrabold tracking-tight text-[#244C3A]"
            >
              CARDBRIDGE<span className="text-[#A5AA83]">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#686B63]">
              Discover exclusive credit card offers, connect with eligible
              cardholders and make smarter purchasing decisions with CardBridge.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-[#252824]">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-4">
              <a href="#home" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                Home
              </a>

              <a href="#how-it-works" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                How It Works
              </a>

              <a href="#offers" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                Explore Offers
              </a>

              <a href="#about" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                About Us
              </a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-[#252824]">
              Support
            </h3>

            <div className="mt-5 flex flex-col gap-4">
              <a href="#contact" className="flex items-center gap-2 text-sm text-[#686B63] hover:text-[#244C3A]">
                Contact Us <ArrowUpRight size={14} />
              </a>

              <a href="#privacy" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                Privacy Policy
              </a>

              <a href="#terms" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                Terms & Conditions
              </a>

              <a href="#faqs" className="text-sm text-[#686B63] hover:text-[#244C3A]">
                FAQs
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[#EEECE4] pt-7 md:flex-row md:items-center">
          <p className="text-xs text-[#92948C]">
            © 2026 CardBridge Technologies. All rights reserved.
          </p>

          <p className="text-xs text-[#92948C]">
            Built to make every purchase more rewarding.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;