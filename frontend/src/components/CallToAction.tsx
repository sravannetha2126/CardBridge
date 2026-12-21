import { ArrowRight } from "lucide-react";

function CallToAction() {
  return (
    <section className="bg-[#244C3A] px-8 py-20">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-semibold text-white">
          Ready to Discover Better Deals?
        </h2>

        <p className="text-[#D5DED5] mt-5 text-lg">
          Start exploring available credit card offers with CardBridge.
        </p>

        <button className="bg-[#F8F7F2] text-[#244C3A] px-8 py-4 mt-9 inline-flex items-center gap-3 font-semibold">
          Get Started
          <ArrowRight size={18} />
        </button>

      </div>
    </section>
  );
}

export default CallToAction;