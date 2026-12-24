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

function CustomerDashboard() {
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
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-left ${
                  index === 0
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
              Customer Dashboard
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#252824] mt-1">
              Welcome back!
            </h1>
            <p className="text-gray-500 text-sm mt-2">
              Discover offers and make your next purchase more rewarding.
            </p>
          </div>

          <div className="w-11 h-11 bg-[#244C3A] rounded-full flex items-center justify-center text-white font-semibold">
            C
          </div>
        </div>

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

            <button className="bg-[#A5AA83] text-[#252824] px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#B8BE96] transition">
              <Search size={18} />
              Find Offers
            </button>
          </div>

        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

          {[
            {
              title: "Total Requests",
              value: "12",
              icon: ClipboardList,
            },
            {
              title: "Active Transactions",
              value: "3",
              icon: Clock,
            },
            {
              title: "Completed Orders",
              value: "8",
              icon: CheckCircle,
            },
            {
              title: "Total Savings",
              value: "₹12,450",
              icon: TrendingDown,
            },
          ].map((stat) => {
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

        {/* Available Offers */}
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

            <button className="text-sm text-[#244C3A] font-semibold flex items-center gap-1">
              View All <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {[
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
            ].map((offer) => (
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

                <button className="w-full mt-5 border border-[#244C3A] text-[#244C3A] py-2.5 rounded-lg text-sm font-semibold hover:bg-[#F1F4EF]">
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

        <p className="text-center text-xs text-gray-400 mt-8">
          © 2026 CardBridge Technologies.
        </p>

      </main>

    </div>
  );
}

export default CustomerDashboard;