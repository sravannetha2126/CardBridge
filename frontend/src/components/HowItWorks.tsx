import { Link, Search, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Link,
    title: "Share Your Product Link",
    description:
      "Paste your product URL and let CardBridge discover available credit card offers.",
  },
  {
    number: "02",
    icon: Search,
    title: "Discover Better Offers",
    description:
      "Compare available bank discounts, eligibility conditions and potential savings.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Connect and Save",
    description:
      "Connect with an eligible cardholder and coordinate your purchase through the platform.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white px-8 py-24">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-sm tracking-[3px] uppercase text-[#244C3A]">
            Simple Process
          </p>

          <h2 className="text-4xl font-semibold text-[#252824] mt-4">
            How CardBridge Works
          </h2>

          <p className="text-gray-500 mt-4">
            Three simple steps to discover better deals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="border-t-2 border-[#244C3A] pt-8">

                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#A5AA83] font-semibold">
                    {step.number}
                  </span>

                  <Icon size={28} className="text-[#244C3A]" />
                </div>

                <h3 className="text-xl font-semibold mt-8 text-[#252824]">
                  {step.title}
                </h3>

                <p className="text-gray-500 leading-7 mt-4">
                  {step.description}
                </p>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;