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

function CustomerDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");

  const stats = [
    { title: "Total Requests", value: "12", icon: ClipboardList },
    { title: "Active Transactions", value: "3", icon: Clock },
    { title: "Completed Orders", value: "8", icon: CheckCircle },
    { title: "Total Savings", value: "₹12,450", icon: TrendingDown },
  ];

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

            {/* Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="bg-white border border-[#EEECE4] rounded-xl p-5"
                  >
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-500">
                        {stat.title}
                      </p>

                      <Icon size={20} className="text-[#244C3A]" />
                    </div>

                    <h3 className="text-2xl font-bold text-[#252824] mt-4">
                      {stat.value}
                    </h3>
                  </div>
                );
              })}

            </section>

            {/* Product Search */}
            <section className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8">

              <h2 className="text-xl sm:text-2xl font-semibold mb-2">
                Find the Best Credit Card Offers
              </h2>

              <p className="text-sm text-gray-200 mb-6">
                Paste a product link and discover available discounts.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">

                <input
                  type="url"
                  placeholder="Paste your shopping product URL here..."
                  className="flex-1 px-4 py-3 rounded-lg bg-white text-[#252824] outline-none"
                />

                <button
                  onClick={() => setActiveMenu("Find Offers")}
                  className="bg-[#A5AA83] text-[#252824] px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#B8BE96] transition"
                >
                  <Search size={18} />
                  Find Offers
                </button>

              </div>

            </section>

            {/* Popular Offers */}
            <section className="mb-10">

              <div className="flex justify-between items-center mb-5">

                <div>
                  <h2 className="text-xl font-bold text-[#252824]">
                    Popular Bank Offers
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Explore available discounts.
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

            {/* Recent Requests */}
            <section className="bg-white border border-[#EEECE4] rounded-xl p-6">

              <h2 className="text-xl font-bold text-[#252824] mb-5">
                Recent Requests
              </h2>

              <div className="text-center py-10">

                <ShoppingBag size={35} className="mx-auto text-gray-300 mb-3" />

                <p className="text-gray-500 text-sm">
                  Your recent purchase requests will appear here.
                </p>

              </div>

            </section>

          </>
        )}

        {/* FIND OFFERS */}
        {activeMenu === "Find Offers" && (

          <section>

            <div className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8">

              <h2 className="text-xl sm:text-2xl font-semibold mb-2">
                Find the Best Credit Card Offers
              </h2>

              <p className="text-sm text-gray-200 mb-6">
                Enter your shopping product URL to explore available discounts.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">

                <input
                  type="url"
                  placeholder="Paste your shopping product URL here..."
                  className="flex-1 px-4 py-3 rounded-lg bg-white text-[#252824] outline-none"
                />

                <button className="bg-[#A5AA83] text-[#252824] px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#B8BE96] transition">
                  <Search size={18} />
                  Search
                </button>

              </div>

            </div>

            <div className="bg-white border border-[#EEECE4] rounded-xl p-8 text-center">

              <Search size={40} className="mx-auto text-[#244C3A] mb-4" />

              <h2 className="text-xl font-bold text-[#252824]">
                Discover Better Deals
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Your eligible card offers will appear here after searching for a product.
              </p>

            </div>

          </section>

        )}

        {/* OTHER MENU SECTIONS */}
        {!["Overview", "Find Offers"].includes(activeMenu) && (

          <section className="bg-white border border-[#EEECE4] rounded-xl p-10 text-center">

            <div className="w-16 h-16 bg-[#F1F4EF] rounded-full flex items-center justify-center mx-auto mb-5">

              <ShoppingBag size={30} className="text-[#244C3A]" />

            </div>

            <h2 className="text-xl font-bold text-[#252824]">
              {activeMenu}
            </h2>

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

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 CardBridge Technologies.
        </p>

      </main>

    </div>
  );
}

export default CustomerDashboard;