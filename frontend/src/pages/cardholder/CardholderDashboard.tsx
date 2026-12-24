import { Link } from "react-router-dom";
import {
  Home,
  CreditCard,
  ClipboardList,
  ShoppingBag,
  History,
  Wallet,
  MessageCircle,
  Star,
  User,
  Settings,
  LogOut,
  TrendingUp,
  CheckCircle,
  Clock,
  ArrowUpRight,
  Plus,
} from "lucide-react";

const menuItems = [
  { name: "Overview", icon: Home },
  { name: "My Bank Cards", icon: CreditCard },
  { name: "Incoming Requests", icon: ClipboardList },
  { name: "Active Orders", icon: ShoppingBag },
  { name: "Transaction History", icon: History },
  { name: "Earnings", icon: Wallet },
  { name: "Messages", icon: MessageCircle },
  { name: "Reviews", icon: Star },
  { name: "Profile", icon: User },
  { name: "Settings", icon: Settings },
];

function CardholderDashboard() {
  return (
    <div className="min-h-screen bg-[#F8F7F2] flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#EEECE4] p-6 hidden md:flex flex-col">

        <Link to="/" className="text-2xl font-bold text-[#244C3A] mb-10">
          CARDBRIDGE.
        </Link>

        <p className="text-xs text-gray-400 uppercase mb-4">
          Cardholder Menu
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
              Cardholder Dashboard
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#252824] mt-1">
              Welcome back!
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Manage your bank cards and customer requests.
            </p>
          </div>

          <div className="w-11 h-11 bg-[#244C3A] rounded-full flex items-center justify-center text-white font-semibold">
            H
          </div>
        </div>

        {/* Add Bank Card */}
        <section className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">

          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">
              Manage Your Bank Cards
            </h2>

            <p className="text-sm text-gray-200">
              Register eligible bank cards and receive relevant purchase requests.
            </p>
          </div>

          <button className="bg-[#A5AA83] text-[#252824] px-5 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#B8BE96] transition">
            <Plus size={18} />
            Add Bank Card
          </button>

        </section>

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">

          {[
            {
              title: "Registered Cards",
              value: "3",
              icon: CreditCard,
            },
            {
              title: "Total Requests",
              value: "18",
              icon: ClipboardList,
            },
            {
              title: "Successful Transactions",
              value: "12",
              icon: CheckCircle,
            },
            {
              title: "Total Earnings",
              value: "₹8,450",
              icon: TrendingUp,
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

        {/* Registered Cards */}
        <section className="mb-10">

          <div className="flex justify-between items-center mb-5">
            <div>
              <h2 className="text-xl font-bold text-[#252824]">
                My Bank Cards
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Your registered cards.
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
                card: "Infinia Metal",
                type: "Credit Card",
              },
              {
                bank: "ICICI Bank",
                card: "Emeralde Private",
                type: "Credit Card",
              },
              {
                bank: "Axis Bank",
                card: "Magnus",
                type: "Credit Card",
              },
            ].map((card) => (
              <div
                key={card.bank}
                className="bg-white border border-[#EEECE4] rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 bg-[#F1F4EF] rounded-lg flex items-center justify-center">
                    <CreditCard size={21} className="text-[#244C3A]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#252824]">
                      {card.bank}
                    </h3>

                    <p className="text-xs text-gray-500">
                      {card.type}
                    </p>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-[#244C3A]">
                  {card.card}
                </h3>

                <p className="text-xs text-gray-400 mt-2">
                  Demonstration card data
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* Incoming Requests */}
        <section className="bg-white border border-[#EEECE4] rounded-xl p-6 mb-8">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-[#252824]">
              Incoming Requests
            </h2>

            <button className="text-sm text-[#244C3A] font-semibold">
              View All
            </button>
          </div>

          <div className="text-center py-10">
            <Clock size={35} className="mx-auto text-gray-300 mb-3" />

            <p className="text-gray-500 text-sm">
              New customer requests will appear here.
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

export default CardholderDashboard;