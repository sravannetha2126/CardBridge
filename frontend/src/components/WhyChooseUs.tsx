import {
  Landmark,
  BadgeIndianRupee,
  ShieldCheck,
  ClipboardList,
} from "lucide-react";

const features = [
  {
    icon: Landmark,
    title: "Multiple Bank Offers",
    description:
      "Explore credit card discounts from multiple banks in one convenient marketplace.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    description:
      "Understand the original price, available discount and estimated final price before proceeding.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Cardholders",
    description:
      "Connect with registered cardholders through a platform designed to encourage trust and transparency.",
  },
  {
    icon: ClipboardList,
    title: "Easy Request Tracking",
    description:
      "Track your requests, monitor transaction progress and keep your purchase activity organized.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="about" className="bg-white px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#A5AA83]">
            The CardBridge Advantage
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#252824] md:text-4xl">
            Why Choose CardBridge?
          </h2>

          <p className="mt-5 text-base leading-7 text-[#686B63]">
            A simpler way to discover credit card offers, compare savings
            and connect with eligible cardholders.
          </p>
        </div>

        {/* Features */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-[#EEECE4] bg-[#F8F7F2] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-[#E9EDE5]">
                  <Icon size={27} className="text-[#244C3A]" />
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#252824]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#686B63]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;