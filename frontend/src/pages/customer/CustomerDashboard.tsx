import { useEffect, useState } from "react";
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
  X,
  Send,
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

type PurchaseRequest = {
  id: string;
  product: string;
  bank: string;
  card: string;
  originalPrice: number;
  discount: number;
  finalPrice: number;
  customerName: string;
  phone: string;
  address: string;
  status: "Pending" | "Accepted" | "Rejected";
  date: string;
};

const REQUESTS_STORAGE_KEY = "cardbridge_requests";

function readRequests(): PurchaseRequest[] {
  try {
    const storedRequests = localStorage.getItem(REQUESTS_STORAGE_KEY);

    if (!storedRequests) return [];

    const parsed = JSON.parse(storedRequests);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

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

  const [showRequestForm, setShowRequestForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [requestError, setRequestError] = useState("");

  const [requests, setRequests] = useState<PurchaseRequest[]>(readRequests);
  // Synchronize requests when another dashboard updates localStorage.
useEffect(() => {
  const syncRequests = () => {
    setRequests(readRequests());
  };

  window.addEventListener("storage", syncRequests);
  window.addEventListener("focus", syncRequests);

  return () => {
    window.removeEventListener("storage", syncRequests);
    window.removeEventListener("focus", syncRequests);
  };
}, []);

  const stats = [
    {
      title: "Total Requests",
      value: String(requests.length),
      icon: ClipboardList,
    },
    {
      title: "Active Transactions",
      value: "0",
      icon: Clock,
    },
    {
      title: "Completed Orders",
      value: "0",
      icon: CheckCircle,
    },
    {
      title: "Total Savings",
      value: "₹0",
      icon: TrendingDown,
    },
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

  const submitRequest = () => {
    setRequestError("");

    if (!customerName.trim()) {
      setRequestError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      setRequestError("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!deliveryAddress.trim()) {
      setRequestError("Please enter your delivery address.");
      return;
    }

    if (selectedOffer === null) {
      setRequestError("Please select an offer first.");
      return;
    }

    const offer = productOffers[selectedOffer];

const newRequest: PurchaseRequest = {
  id: `CB-${Date.now().toString().slice(-6)}`,
  product: demoProduct.name,
  bank: offer.bank,
  card: offer.card,
  originalPrice: demoProduct.price,
  discount: offer.discount,
  finalPrice: demoProduct.price - offer.discount,
  customerName,
  phone,
  address: deliveryAddress,
  status: "Pending",
  date: new Date().toLocaleDateString("en-IN"),
};

// Read existing requests and save the new request.
const updatedRequests = [newRequest, ...readRequests()];

localStorage.setItem(
  REQUESTS_STORAGE_KEY,
  JSON.stringify(updatedRequests)
);

setRequests(updatedRequests);

    setRequests((previous) => [newRequest, ...previous]);

    setShowRequestForm(false);
    setActiveMenu("My Requests");

    setCustomerName("");
    setPhone("");
    setDeliveryAddress("");
    setRequestError("");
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
                  Sample product preview. The entered URL has not been extracted yet.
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
                  onClick={() => setShowRequestForm(true)}
                  className="bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-[#315D49]"
                >
                  Continue to Request
                </button>
              </div>
            </div>
          )}

          <p className="text-xs text-gray-400 mt-6">
            Note: Product details and bank discounts are illustrative demo data.
            Actual offers, eligibility, fees and final prices must be verified.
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
                {item.name === "My Requests" && requests.length > 0 && (
                  <span className="ml-auto bg-[#A5AA83] text-[#252824] rounded-full px-2 py-0.5 text-xs">
                    {requests.length}
                  </span>
                )}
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

                        <p className="text-xs text-gray-500">{offer.card}</p>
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
          </>
        )}

        {/* FIND OFFERS */}
        {activeMenu === "Find Offers" && <ProductSearch />}

        {/* MY REQUESTS */}
        {activeMenu === "My Requests" && (
          <section>
            {requests.length === 0 ? (
              <div className="bg-white border border-[#EEECE4] rounded-xl p-10 text-center">
                <ClipboardList
                  size={40}
                  className="mx-auto text-[#244C3A] mb-4"
                />

                <h2 className="text-xl font-bold text-[#252824]">
                  No Requests Yet
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Your submitted purchase requests will appear here.
                </p>

                <button
                  onClick={() => setActiveMenu("Find Offers")}
                  className="mt-6 bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold"
                >
                  Find Offers
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="bg-white border border-[#EEECE4] rounded-xl p-6"
                  >
                    <div className="flex flex-col sm:flex-row justify-between gap-4">
                      <div>
                        <p className="text-xs text-gray-400">
                          Request ID: {request.id}
                        </p>

                        <h2 className="text-lg font-bold text-[#252824] mt-2">
                          {request.product}
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                          {request.bank} · {request.card}
                        </p>
                      </div>

                      <span
        className={`h-fit text-xs font-semibold px-3 py-2 rounded-full ${
    request.status === "Pending"
      ? "bg-yellow-100 text-yellow-800"
      : request.status === "Accepted"
      ? "bg-green-100 text-green-800"
      : "bg-red-100 text-red-700"
  }`}
>
  {request.status}
</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[#EEECE4] mt-5 pt-5">
                      <div>
                        <p className="text-xs text-gray-400">Product Price</p>
                        <p className="font-semibold mt-1">
                          {formatPrice(request.originalPrice)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Discount</p>
                        <p className="font-semibold text-green-700 mt-1">
                          {formatPrice(request.discount)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">
                          Estimated Final Price
                        </p>
                        <p className="font-bold text-[#244C3A] mt-1">
                          {formatPrice(request.finalPrice)}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-gray-400 mt-5">
                      Submitted on {request.date}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* OTHER MENU SECTIONS */}
        {!["Overview", "Find Offers", "My Requests"].includes(activeMenu) && (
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
              className="mt-6 bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold"
            >
              Back to Overview
            </button>
          </section>
        )}

        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 CardBridge Technologies.
        </p>
      </main>

      {/* REQUEST FORM MODAL */}
      {showRequestForm && selectedOffer !== null && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-[#252824]">
                  Submit Purchase Request
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Review your offer and provide your details.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowRequestForm(false);
                  setRequestError("");
                }}
                className="text-gray-400 hover:text-gray-700"
                aria-label="Close request form"
              >
                <X size={22} />
              </button>
            </div>

            <div className="bg-[#F1F4EF] rounded-xl p-5 mb-6">
              <p className="text-xs text-gray-500">Selected Product</p>

              <h3 className="font-bold text-[#252824] mt-1">
                {demoProduct.name}
              </h3>

              <p className="text-sm text-gray-600 mt-2">
                {productOffers[selectedOffer].bank} ·{" "}
                {productOffers[selectedOffer].card}
              </p>

              <div className="flex justify-between text-sm mt-4">
                <span className="text-gray-500">Product Price</span>
                <span>{formatPrice(demoProduct.price)}</span>
              </div>

              <div className="flex justify-between text-sm mt-2">
                <span className="text-gray-500">Discount</span>
                <span className="text-green-700">
                  -{formatPrice(productOffers[selectedOffer].discount)}
                </span>
              </div>

              <div className="flex justify-between font-bold mt-3 pt-3 border-t border-[#DDE4D8]">
                <span>Estimated Price</span>
                <span className="text-[#244C3A]">
                  {formatPrice(
                    demoProduct.price -
                      productOffers[selectedOffer].discount
                  )}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#252824] mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full border border-[#DDD] rounded-lg px-4 py-3 outline-none focus:border-[#244C3A]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#252824] mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="10-digit mobile number"
                  className="w-full border border-[#DDD] rounded-lg px-4 py-3 outline-none focus:border-[#244C3A]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#252824] mb-2">
                  Delivery Address
                </label>

                <textarea
                  rows={3}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter your delivery address"
                  className="w-full border border-[#DDD] rounded-lg px-4 py-3 outline-none resize-none focus:border-[#244C3A]"
                />
              </div>
            </div>

            {requestError && (
              <p className="flex items-center gap-2 text-sm text-red-600 mt-4">
                <AlertCircle size={16} />
                {requestError}
              </p>
            )}

            <button
              onClick={submitRequest}
              className="w-full bg-[#244C3A] text-white py-3 rounded-lg font-semibold mt-6 flex items-center justify-center gap-2 hover:bg-[#315D49]"
            >
              <Send size={17} />
              Submit Request
            </button>

            <p className="text-xs text-gray-400 text-center mt-4">
              This is a prototype request. No payment or card transaction will
              take place.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerDashboard;