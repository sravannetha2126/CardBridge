import { ArrowRight, Search } from "lucide-react";

function Hero() {
  return (
    <section className="bg-[#F8F7F2] px-8 py-24">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        <div>

          <p className="text-sm uppercase tracking-[3px] text-[#244C3A] mb-6">
            Smarter Shopping Starts Here
          </p>

          <h1 className="text-5xl md:text-6xl font-semibold leading-tight text-[#252824]">
            Your Next Purchase Deserves a
            <span className="text-[#244C3A]"> Better Deal.</span>
          </h1>

          <p className="text-[#666A63] text-lg leading-8 mt-6 max-w-lg">
            Discover exclusive credit card offers, connect with eligible
            cardholders and make smarter purchases with CardBridge.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <button className="bg-[#244C3A] text-white px-7 py-4 rounded-md flex items-center gap-3">
              Explore Offers
              <ArrowRight size={18} />
            </button>

            <button className="border border-[#244C3A] text-[#244C3A] px-7 py-4 rounded-md">
              How It Works
            </button>

          </div>

          <div className="mt-12 border-t border-[#DDDCD3] pt-6">
            <p className="text-sm text-[#777A72]">
              Discover offers. Connect. Save smarter.
            </p>
          </div>

        </div>

        <div className="bg-[#EEECE4] min-h-[400px] rounded-lg flex items-center justify-center p-8">

          <div className="bg-white shadow-sm p-8 rounded-lg w-full max-w-sm">

            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#E8EEE8] p-3 rounded-md">
                <Search className="text-[#244C3A]" />
              </div>

              <div>
                <p className="font-semibold text-[#252824]">
                  Find Your Best Offer
                </p>
                <p className="text-xs text-gray-500">
                  Smart shopping starts here
                </p>
              </div>
            </div>

            <div className="border border-gray-200 rounded-md p-4">
              <p className="text-xs text-gray-500 mb-2">
                PRODUCT PRICE
              </p>
              <p className="text-3xl font-semibold text-[#252824]">
                ₹24,999
              </p>
            </div>

            <div className="mt-5 flex justify-between text-sm">
              <span className="text-gray-500">Card discount</span>
              <span className="text-[#244C3A] font-semibold">- ₹2,500</span>
            </div>

            <div className="border-t mt-5 pt-5 flex justify-between">
              <span className="font-semibold">Your savings</span>
              <span className="text-xl font-bold text-[#244C3A]">
                ₹2,500
              </span>
            </div>

            <button className="w-full bg-[#244C3A] text-white py-3 mt-6 rounded-md">
              Explore Offers
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;