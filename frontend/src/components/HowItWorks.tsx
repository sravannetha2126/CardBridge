import { Link, Search, Users, ArrowRight } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Paste Product Link",
      description:
        "Copy the product URL from your favourite shopping website and paste it into CardBridge.",
      icon: Link,
    },
    {
      number: "02",
      title: "Discover Best Offers",
      description:
        "Explore available bank offers, compare discounts and find the best deal for your purchase.",
      icon: Search,
    },
    {
      number: "03",
      title: "Connect with Cardholder",
      description:
        "Choose an eligible offer and send a request to a verified cardholder to proceed.",
      icon: Users,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-white px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A5AA83]">
            Simple Process
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#252824] md:text-4xl">
            How CardBridge Works
          </h2>

          <p className="mt-5 text-base leading-7 text-[#686B63]">
            Finding better credit card deals has never been easier.
            Three simple steps bring you closer to smarter savings.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-xl border border-[#EEECE4] bg-[#F8F7F2] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#E9EDE5]">
                    <Icon size={27} className="text-[#244C3A]" />
                  </div>

                  <span className="text-4xl font-bold text-[#E2E3D9]">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-[#252824]">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#686B63]">
                  {step.description}
                </p>

                {index !== 2 && (
                  <div className="mt-8 hidden items-center gap-2 text-sm font-semibold text-[#244C3A] md:flex">
                    Next Step <ArrowRight size={16} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;