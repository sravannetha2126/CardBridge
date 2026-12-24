import {
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  CreditCard,
  TrendingDown,
} from "lucide-react";

const Hero = () => {
  const offers = [
    {
      product: "MacBook Air M3",
      originalPrice: "₹1,14,900",
      finalPrice: "₹1,07,400",
      bank: "HDFC Infinia Metal",
      discount: "₹7,500 OFF",
      cardholders: "12 cardholders",
    },
    {
      product: "Sony WH-1000XM5",
      originalPrice: "₹29,990",
      finalPrice: "₹26,390",
      bank: "Axis Magnus",
      discount: "₹3,600 OFF",
      cardholders: "7 cardholders",
    },
  ];

  return (
    <section
      id="home"
      className="overflow-hidden bg-[#F8F7F2] px-6 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EEECE4] bg-white px-4 py-2">
            <ShieldCheck size={16} className="text-[#244C3A]" />
            <span className="text-xs font-semibold tracking-wide text-[#244C3A]">
              VERIFIED CARDHOLDER MARKETPLACE
            </span>
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight text-[#252824] md:text-6xl">
            Your Next Purchase Deserves a{" "}
            <span className="text-[#244C3A]">Better Deal.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-[#686B63] md:text-lg">
            Discover exclusive credit card offers, connect with eligible
            cardholders and make smarter purchases with CardBridge.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#offers"
              className="flex items-center gap-2 rounded-md bg-[#244C3A] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#193729]"
            >
              Explore Offers
              <ArrowRight size={17} />
            </a>

            <a
              href="#get-started"
              className="rounded-md border border-[#244C3A] px-7 py-4 text-sm font-semibold text-[#244C3A] transition hover:bg-[#EEECE4]"
            >
              Get Started
            </a>
          </div>

          {/* Statistics */}
          <div className="mt-14 flex flex-wrap gap-10 border-t border-[#E5E3DA] pt-8">
            <div>
              <h3 className="text-3xl font-bold text-[#244C3A]">4+</h3>
              <p className="mt-1 text-sm text-[#686B63]">Partner Banks</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#244C3A]">12%</h3>
              <p className="mt-1 text-sm text-[#686B63]">Potential Savings</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-[#244C3A]">100%</h3>
              <p className="mt-1 text-sm text-[#686B63]">Verified Profiles*</p>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#92948C]">
            *Illustrative marketplace statistics for the prototype.
          </p>
        </div>

        {/* Right Offer Comparison Cards */}
        <div className="relative">
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#EEECE4] blur-3xl" />

          <div className="relative rounded-xl border border-[#E8E6DD] bg-white p-6 shadow-xl shadow-[#252824]/5 md:p-8">
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A5AA83]">
                  Smart Shopping
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#252824]">
                  Compare & Save
                </h2>
              </div>

              <div className="rounded-lg bg-[#F0F2E9] p-3">
                <ShoppingBag className="text-[#244C3A]" size={24} />
              </div>
            </div>

            <div className="space-y-5">
              {offers.map((offer) => (
                <div
                  key={offer.product}
                  className="rounded-lg border border-[#EEECE4] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-[#252824]">
                        {offer.product}
                      </h3>
                      <p className="mt-1 text-xs text-[#92948C]">
                        Retail Price: {offer.originalPrice}
                      </p>
                    </div>

                    <CreditCard size={22} className="text-[#A5AA83]" />
                  </div>

                  <div className="my-4 flex items-center justify-between rounded-md bg-[#F5F6F0] p-3">
                    <div>
                      <p className="text-xs text-[#686B63]">Available Offer</p>
                      <p className="mt-1 text-sm font-semibold text-[#244C3A]">
                        {offer.bank}
                      </p>
                      <p className="mt-1 text-xs text-[#92948C]">
                        {offer.cardholders}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-bold text-[#244C3A]">
                        {offer.discount}
                      </p>
                      <p className="mt-1 text-xs text-[#92948C]">
                        <TrendingDown size={13} className="inline" /> Savings
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#686B63]">
                      Estimated price
                    </span>
                    <span className="text-lg font-bold text-[#244C3A]">
                      {offer.finalPrice}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 text-center text-xs text-[#92948C]">
              Demo offers and prices — not live bank offers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;