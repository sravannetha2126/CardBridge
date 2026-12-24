import { ArrowUpRight, CreditCard, Users } from "lucide-react";

const bankOffers = [
  {
    bank: "HDFC Bank",
    cards: "Infinia & Regalia Gold",
    discount: "10% OFF",
    maximum: "Up to ₹7,500",
    minimum: "As per offer terms",
    holders: "24 active cardholders",
    tag: "POPULAR",
  },
  {
    bank: "ICICI Bank",
    cards: "Sapphiro & Emeralde",
    discount: "₹4,500 OFF",
    maximum: "Maximum ₹4,500",
    minimum: "Minimum order ₹35,000",
    holders: "18 active cardholders",
    tag: "EXCLUSIVE",
  },
  {
    bank: "SBI Card",
    cards: "Cashback & Elite",
    discount: "10% OFF",
    maximum: "Up to ₹5,000",
    minimum: "As per offer terms",
    holders: "31 active cardholders",
    tag: "POPULAR",
  },
  {
    bank: "Axis Bank",
    cards: "Magnus & Atlas",
    discount: "12% OFF",
    maximum: "Up to ₹6,000",
    minimum: "As per offer terms",
    holders: "14 active cardholders",
    tag: "SPECIAL",
  },
];

const BankOffers = () => {
  return (
    <section id="offers" className="bg-[#F8F7F2] px-6 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#A5AA83]">
              Explore Opportunities
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#252824] md:text-4xl">
              Offers Across Leading Banks
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#686B63]">
              Discover credit card deals from leading banks and find
              opportunities to save on your next purchase.
            </p>
          </div>

          <a
            href="#get-started"
            className="flex w-fit items-center gap-2 text-sm font-semibold text-[#244C3A] hover:underline"
          >
            Explore all offers
            <ArrowUpRight size={17} />
          </a>
        </div>

        {/* Bank Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bankOffers.map((offer) => (
            <div
              key={offer.bank}
              className="flex flex-col rounded-xl border border-[#E8E6DD] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#F0F2E9]">
                  <CreditCard size={24} className="text-[#244C3A]" />
                </div>

                <span className="rounded-full bg-[#F0F2E9] px-3 py-1 text-[10px] font-bold tracking-wide text-[#244C3A]">
                  {offer.tag}
                </span>
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#252824]">
                {offer.bank}
              </h3>

              <p className="mt-2 text-sm text-[#686B63]">
                {offer.cards}
              </p>

              <div className="my-6 border-t border-[#EEECE4]" />

              <p className="text-xs font-medium uppercase tracking-wide text-[#92948C]">
                Available Discount
              </p>

              <h4 className="mt-2 text-2xl font-bold text-[#244C3A]">
                {offer.discount}
              </h4>

              <div className="mt-5 space-y-3">
                <div>
                  <p className="text-xs text-[#92948C]">Maximum discount</p>
                  <p className="mt-1 text-sm font-semibold text-[#252824]">
                    {offer.maximum}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#92948C]">Minimum purchase</p>
                  <p className="mt-1 text-sm font-semibold text-[#252824]">
                    {offer.minimum}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-2 border-t border-[#EEECE4] pt-5 mt-6">
                <Users size={16} className="text-[#A5AA83]" />
                <span className="text-xs text-[#686B63]">
                  {offer.holders}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#92948C]">
          Illustrative demo offers. Actual discounts, eligibility and availability
          depend on bank and merchant terms.
        </p>
      </div>
    </section>
  );
};

export default BankOffers;