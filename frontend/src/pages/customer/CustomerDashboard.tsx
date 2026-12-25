import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Home,
  Search,
  ClipboardList,
  ShoppingBag,
  History,
  Heart,
  MessageCircle,
  User,
  Settings,
  LogOut,
  CreditCard,
  ArrowUpRight,
  TrendingDown,
  CheckCircle,
  Clock,
  Package,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: Home },
  { name: "Find Offers", icon: Search },
  { name: "My Requests", icon: ClipboardList },
  { name: "Active Transactions", icon: ShoppingBag },
  { name: "Order History", icon: History },
  { name: "Saved Offers", icon: Heart },
  { name: "Messages", icon: MessageCircle },
  { name: "Profile", icon: User },
  { name: "Settings", icon: Settings },
];

const offers = [
  {
    bank: "HDFC Bank",
    card: "Infinia & Regalia Gold",
    discount: "10% OFF",
    maximum: "Up to ₹7,500",
  },
  {
    bank: "ICICI Bank",
    card: "Sapphiro & Emeralde",
    discount: "₹4,500 OFF",
    maximum: "Maximum ₹4,500",
  },
  {
    bank: "SBI Card",
    card: "Cashback & Elite",
    discount: "10% OFF",
    maximum: "Up to ₹5,000",
  },
];

const demoProduct = {
  name: "Apple MacBook Air M3",
  price: 114900,
  image:
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
};

const productOffers = [
  {
    bank: "HDFC Bank",
    card: "Infinia Credit Card",
    discount: 7500,
    description: "Instant discount (demo)",
  },
  {
    bank: "ICICI Bank",
    card: "Emeralde Credit Card",
    discount: 4500,
    description: "Special card offer (demo)",
  },
  {
    bank: "SBI Card",
    card: "Elite Credit Card",
    discount: 3000,
    description: "Instant discount (demo)",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function CustomerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [productUrl, setProductUrl] = useState("");
  const [searchError, setSearchError] = useState("");
  const [productFound, setProductFound] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<number | null>(null);

  const stats = [
    { title: "Total Requests", value: "12", icon: ClipboardList },
    { title: "Active Transactions", value: "3", icon: Clock },
    { title: "Completed Orders", value: "8", icon: CheckCircle },
    { title: "Total Savings", value: "₹12,450", icon: TrendingDown },
  ];

  const searchProduct = () => {
    setSearchError("");
    setProductFound(false);
    setSelectedOffer(null);

    if (!productUrl.trim()) {
      setSearchError("Please enter a product URL.");
      return;
    }

    try {
      const parsedUrl = new URL(productUrl);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setSearchError("Please enter a valid HTTP or HTTPS URL.");
        return;
      }

      setProductFound(true);
    } catch {
      setSearchError("Please enter a valid product URL.");
    }
  };

  const ProductSearch = () => (
    <div>
      <section className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8">
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">
          Find the Best Credit Card Offers
        </h2>

        <p className="text-sm text-gray-200 mb-6">
          Paste your shopping product URL and explore potential savings.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="url"
            value={productUrl}
            onChange={(e) => {
              setProductUrl(e.target.value);
              setSearchError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") searchProduct();
            }}
            placeholder="Paste your shopping product URL here..."
            className="flex-1 px-4 py-3 rounded-lg bg-white text-[#252824] outline-none"
          />

          <button
            onClick={searchProduct}
            className="bg-[#A5AA83] text-[#252824] px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#B8BE96] transition"
          >
            <Search size={18} />
            Search
          </button>
        </div>

        {searchError && (
          <p className="flex items-center gap-2 text-sm text-red-200 mt-3">
            <AlertCircle size={16} />
            {searchError}
          </p>
        )}
      </section>

      {!productFound && (
        <div className="bg-white border border-[#EEECE4] rounded-xl p-8 text-center">
          <Search size={40} className="mx-auto text-[#244C3A] mb-4" />

          <h2 className="text-xl font-bold text-[#252824]">
            Discover Better Deals
          </h2>

          <p className="text-sm text-gray-500 mt-2">
            Enter a product URL to see a sample product and matching demo offers.
          </p>
        </div>
      )}

      {productFound && (
        <>
          <div className="bg-white border border-[#EEECE4] rounded-xl p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-6">
              <img
                src={demoProduct.image}
                alt="Sample MacBook product"
                className="w-full sm:w-48 h-40 object-cover rounded-lg"
              />

              <div className="flex-1">
                <span className="text-xs font-semibold text-[#244C3A] bg-[#F1F4EF] px-3 py-1 rounded-full">
                  DEMO PRODUCT
                </span>

                <h2 className="text-xl font-bold text-[#252824] mt-3">
                  {demoProduct.name}
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Sample product preview. The entered URL has not been
                  extracted yet.
                </p>

                <p className="text-2xl font-bold text-[#244C3A] mt-3">
                  {formatPrice(demoProduct.price)}
                </p>

                <a
                  href={productUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#244C3A] mt-3 underline"
                >
                  Open entered link <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="mb-5">
            <h2 className="text-xl font-bold text-[#252824]">
              Available Demo Offers
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Compare sample discounts before selecting an offer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {productOffers.map((offer, index) => {
              const finalPrice = demoProduct.price - offer.discount;

              return (
                <div
                  key={offer.bank}
                  className={`bg-white border rounded-xl p-6 transition ${
                    selectedOffer === index
                      ? "border-[#244C3A] ring-2 ring-[#244C3A]"
                      : "border-[#EEECE4]"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 bg-[#F1F4EF] rounded-lg flex items-center justify-center">
                      <CreditCard className="text-[#244C3A]" size={22} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#252824]">
                        {offer.bank}
                      </h3>

                      <p className="text-xs text-gray-500">
                        {offer.card}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-500">Potential discount</p>

                  <h2 className="text-2xl font-bold text-[#244C3A] mt-1">
                    {formatPrice(offer.discount)}
                  </h2>

                  <p className="text-xs text-gray-500 mt-1">
                    {offer.description}
                  </p>

                  <div className="border-t border-[#EEECE4] mt-5 pt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-500">Product price</span>
                      <span>{formatPrice(demoProduct.price)}</span>
                    </div>

                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-gray-500">Discount</span>
                      <span className="text-green-700">
                        -{formatPrice(offer.discount)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-[#252824]">
                        Estimated price
                      </span>

                      <span className="text-lg font-bold text-[#244C3A]">
                        {formatPrice(finalPrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedOffer(index)}
                    className={`w-full mt-5 py-3 rounded-lg text-sm font-semibold transition ${
                      selectedOffer === index
                        ? "bg-[#244C3A] text-white"
                        : "border border-[#244C3A] text-[#244C3A] hover:bg-[#F1F4EF]"
                    }`}
                  >
                    {selectedOffer === index
                      ? "Offer Selected"
                      : "Select This Offer"}
                  </button>
                </div>
              );
            })}
          </div>

          {selectedOffer !== null && (
            <div className="bg-[#F1F4EF] border border-[#DDE4D8] rounded-xl p-6 mt-8">
              <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
                <div>
                  <h3 className="font-bold text-lg text-[#244C3A]">
                    Offer Selected Successfully!
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    {productOffers[selectedOffer].bank} -{" "}
                    {productOffers[selectedOffer].card}
                  </p>

                  <p className="text-sm text-gray-600 mt-1">
                    Estimated final price:{" "}
                    <strong>
                      {formatPrice(
                        demoProduct.price -
                          productOffers[selectedOffer].discount
                      )}
                    </strong>
                  </p>
                </div>

                <button
                  onClick={() => {
                    alert(
                      "Request workflow will be implemented in the next step."
                    );
                  }}
                  className="bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#315D49]"
                >
                  Continue to Request
                </button>
              </div>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-6">
            Note: Product details and bank discounts are illustrative demo
            data. Actual offers, eligibility, fees and final prices must be
            verified before a transaction.
          </p>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#EEECE4] p-6 hidden md:flex flex-col">
        <Link to="/" className="text-2xl font-bold text-[#244C3A] mb-10">
          CARDBRIDGE.
        </Link>

        <p className="text-xs text-gray-400 uppercase mb-4">
          Customer Menu
        </p>

        <nav className="space-y-2 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-left transition ${
                  activeMenu === item.name
                    ? "bg-[#244C3A] text-white"
                    : "text-gray-600 hover:bg-[#F1F4EF]"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <Link
          to="/"
          className="flex items-center gap-3 text-sm text-red-500 px-4 py-3 hover:bg-red-50 rounded-lg"
        >
          <LogOut size={18} />
          Logout
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <p className="text-sm text-gray-500">
              Customer Dashboard / {activeMenu}
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#252824] mt-1">
              {activeMenu === "Overview" ? "Welcome back!" : activeMenu}
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Discover offers and make your next purchase more rewarding.
            </p>
          </div>

          <div className="w-11 h-11 bg-[#244C3A] rounded-full flex items-center justify-center text-white font-semibold">
            C
          </div>
        </div>

        {/* OVERVIEW */}
        {activeMenu === "Overview" && (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="bg-white border border-[#EEECE4] rounded-xl p-5"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-500">{stat.title}</p>
                      <Icon size={20} className="text-[#244C3A]" />
                    </div>

                    <h3 className="text-2xl font-bold text-[#252824] mt-4">
                      {stat.value}
                    </h3>
                  </div>
                );
              })}
            </section>

            <section className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8">
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">
                Find the Best Credit Card Offers
              </h2>

              <p className="text-sm text-gray-200 mb-6">
                Paste a product link and discover potential discounts.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="url"
                  value={productUrl}
                  onChange={(e) => {
                    setProductUrl(e.target.value);
                    setSearchError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      searchProduct();
                      setActiveMenu("Find Offers");
                    }
                  }}
                  placeholder="Paste your shopping product URL here..."
                  className="flex-1 px-4 py-3 rounded-lg bg-white text-[#252824] outline-none"
                />

                <button
                  onClick={() => {
                    setActiveMenu("Find Offers");
                    searchProduct();
                  }}
                  className="bg-[#A5AA83] text-[#252824] px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#B8BE96] transition"
                >
                  <Search size={18} />
                  Find Offers
                </button>
              </div>

              {searchError && (
                <p className="text-sm text-red-200 mt-3">{searchError}</p>
              )}
            </section>

            <section className="mb-10">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-xl font-bold text-[#252824]">
                    Popular Bank Offers
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Explore sample discounts.
                  </p>
                </div>

                <button
                  onClick={() => setActiveMenu("Find Offers")}
                  className="text-sm text-[#244C3A] font-semibold flex items-center gap-1"
                >
                  View All <ArrowUpRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {offers.map((offer) => (
                  <div
                    key={offer.bank}
                    className="bg-white border border-[#EEECE4] rounded-xl p-6"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 bg-[#F1F4EF] rounded-lg flex items-center justify-center">
                        <CreditCard className="text-[#244C3A]" size={21} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#252824]">
                          {offer.bank}
                        </h3>

                        <p className="text-xs text-gray-500">
                          {offer.card}
                        </p>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#244C3A]">
                      {offer.discount}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {offer.maximum}
                    </p>

                    <button
                      onClick={() => setActiveMenu("Find Offers")}
                      className="w-full mt-5 border border-[#244C3A] text-[#244C3A] py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F1F4EF]"
                    >
                      Explore Offer
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white border border-[#EEECE4] rounded-xl p-6">
              <h2 className="text-xl font-bold text-[#252824] mb-5">
                Recent Requests
              </h2>

              <div className="text-center py-10">
                <ShoppingBag
                  size={35}
                  className="mx-auto text-gray-300 mb-3"
                />

                <p className="text-gray-500 text-sm">
                  Your recent purchase requests will appear here.
                </p>
              </div>
            </section>
          </>
        )}

        {/* FIND OFFERS */}
        {activeMenu === "Find Offers" && <ProductSearch />}

        {/* OTHER MENU SECTIONS */}
        {!["Overview", "Find Offers"].includes(activeMenu) && (
          <section className="bg-white border border-[#EEECE4] rounded-xl p-10 text-center">
            <div className="w-16 h-16 bg-[#F1F4EF] rounded-full flex items-center justify-center mx-auto mb-5">
              <Package size={30} className="text-[#244C3A]" />
            </div>

            <h2 className="text-xl font-bold text-[#252824]">{activeMenu}</h2>

            <p className="text-gray-500 text-sm mt-3">
              Your {activeMenu.toLowerCase()} information will appear here.
            </p>

            <p className="text-xs text-gray-400 mt-2">
              This section is under development.
            </p>

            <button
              onClick={() => setActiveMenu("Overview")}
              className="mt-6 bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#315D49]"
            >
              Back to Overview
            </button>
          </section>
        )}

        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 CardBridge Technologies.
        </p>
      </main>
    </div>
  );
}

export default CustomerDashboard;