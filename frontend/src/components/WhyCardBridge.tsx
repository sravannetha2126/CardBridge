import { ShieldCheck, BadgePercent, Users } from "lucide-react";

const features = [
  {
    icon: BadgePercent,
    title: "Compare Offers",
    description:
      "Explore available discounts and understand the savings before making a decision.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "View transaction details, applicable charges and request status clearly.",
  },
  {
    icon: Users,
    title: "Connect Easily",
    description:
      "Connect customers with eligible cardholders through a structured request process.",
  },
];

function WhyCardBridge() {
  return (
    <section id="about" className="bg-[#F8F7F2] px-8 py-24">
      <div className="max-w-6xl mx-auto">

        <div className="max-w-2xl mb-14">
          <p className="text-sm tracking-[3px] uppercase text-[#244C3A]">
            Why CardBridge
          </p>

          <h2 className="text-4xl font-semibold mt-4 text-[#252824]">
            A Smarter Way to Discover Card Offers
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="bg-white p-8 border border-[#EEECE4]">

                <Icon size={32} className="text-[#244C3A]" />

                <h3 className="text-xl font-semibold mt-7">
                  {feature.title}
                </h3>

                <p className="text-gray-500 leading-7 mt-4">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyCardBridge;