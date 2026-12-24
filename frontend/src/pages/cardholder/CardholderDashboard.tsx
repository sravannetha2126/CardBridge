import { useState } from "react";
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
  X,
  Trash2,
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

type BankCard = {
  id: number;
  bank: string;
  card: string;
  type: string;
  network: string;
};

function CardholderDashboard() {
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [showModal, setShowModal] = useState(false);

  const [cards, setCards] = useState<BankCard[]>([
    {
      id: 1,
      bank: "HDFC Bank",
      card: "Infinia Metal",
      type: "Credit Card",
      network: "Visa",
    },
    {
      id: 2,
      bank: "ICICI Bank",
      card: "Emeralde Private",
      type: "Credit Card",
      network: "Mastercard",
    },
    {
      id: 3,
      bank: "Axis Bank",
      card: "Magnus",
      type: "Credit Card",
      network: "Visa",
    },
  ]);

  const [formData, setFormData] = useState({
    bank: "",
    card: "",
    network: "",
  });

  const [error, setError] = useState("");

  const addCard = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.bank || !formData.card.trim() || !formData.network) {
      setError("Please complete all fields.");
      return;
    }

    const newCard: BankCard = {
      id: Date.now(),
      bank: formData.bank,
      card: formData.card.trim(),
      type: "Credit Card",
      network: formData.network,
    };

    setCards((previousCards) => [...previousCards, newCard]);

    setFormData({
      bank: "",
      card: "",
      network: "",
    });

    setError("");
    setShowModal(false);
  };

  const removeCard = (id: number) => {
    setCards((previousCards) =>
      previousCards.filter((card) => card.id !== id)
    );
  };

  const stats = [
    {
      title: "Registered Cards",
      value: cards.length.toString(),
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
  ];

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
              Cardholder Dashboard / {activeMenu}
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#252824] mt-1">
              {activeMenu === "Overview" ? "Welcome back!" : activeMenu}
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Manage your bank cards and customer requests.
            </p>
          </div>

          <div className="w-11 h-11 bg-[#244C3A] rounded-full flex items-center justify-center text-white font-semibold">
            H
          </div>

        </div>

        {/* Overview */}
        {activeMenu === "Overview" && (
          <>

            {/* Add Bank Card Banner */}
            <section className="bg-[#244C3A] rounded-2xl p-6 sm:p-8 text-white mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">

              <div>
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">
                  Manage Your Bank Cards
                </h2>

                <p className="text-sm text-gray-200">
                  Register eligible bank cards and receive relevant purchase requests.
                </p>
              </div>

              <button
                onClick={() => setShowModal(true)}
                className="bg-[#A5AA83] text-[#252824] px-5 py-3 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#B8BE96] transition"
              >
                <Plus size={18} />
                Add Bank Card
              </button>

            </section>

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

                <button
                  onClick={() => setActiveMenu("My Bank Cards")}
                  className="text-sm text-[#244C3A] font-semibold flex items-center gap-1"
                >
                  View All <ArrowUpRight size={16} />
                </button>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                {cards.map((card) => (
                  <div
                    key={card.id}
                    className="bg-white border border-[#EEECE4] rounded-xl p-6"
                  >

                    <div className="flex justify-between items-start">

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

                      <button
                        onClick={() => removeCard(card.id)}
                        title="Remove card"
                        className="text-gray-400 hover:text-red-500 transition"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                    <h3 className="text-lg font-semibold text-[#244C3A]">
                      {card.card}
                    </h3>

                    <p className="text-xs text-gray-400 mt-2">
                      Network: {card.network}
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

                <button
                  onClick={() => setActiveMenu("Incoming Requests")}
                  className="text-sm text-[#244C3A] font-semibold"
                >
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

          </>
        )}

        {/* My Bank Cards */}
        {activeMenu === "My Bank Cards" && (

          <section>

            <div className="flex justify-between items-center mb-6">

              <div>
                <h2 className="text-xl font-bold text-[#252824]">
                  Your Registered Cards
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Manage your registered bank cards.
                </p>
              </div>

              <button
                onClick={() => setShowModal(true)}
                className="bg-[#244C3A] text-white px-5 py-3 rounded-lg flex items-center gap-2 text-sm"
              >
                <Plus size={17} />
                Add Card
              </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

              {cards.map((card) => (
                <div
                  key={card.id}
                  className="bg-white border border-[#EEECE4] rounded-xl p-6"
                >

                  <div className="flex justify-between items-center">

                    <CreditCard className="text-[#244C3A]" size={25} />

                    <button
                      onClick={() => removeCard(card.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                  <h3 className="font-bold text-lg text-[#244C3A] mt-5">
                    {card.bank}
                  </h3>

                  <p className="text-gray-600 mt-1">
                    {card.card}
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    {card.type} · {card.network}
                  </p>

                </div>
              ))}

              {cards.length === 0 && (
                <p className="text-gray-500">
                  No cards registered yet. Add your first card.
                </p>
              )}

            </div>

          </section>

        )}

        {/* Other Sections */}
        {!["Overview", "My Bank Cards"].includes(activeMenu) && (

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
              className="mt-6 bg-[#244C3A] text-white px-6 py-3 rounded-lg text-sm font-semibold"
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

      {/* ADD BANK CARD MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <div className="bg-white w-full max-w-lg rounded-2xl p-6 sm:p-8 shadow-xl">

            <div className="flex justify-between items-center mb-6">

              <div>
                <h2 className="text-xl font-bold text-[#252824]">
                  Add Bank Card
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Enter your card information.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowModal(false);
                  setError("");
                }}
                className="text-gray-400 hover:text-gray-700"
              >
                <X size={22} />
              </button>

            </div>

            <form onSubmit={addCard} className="space-y-5">

              {/* Bank */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Bank Name
                </label>

                <select
                  value={formData.bank}
                  onChange={(e) =>
                    setFormData({ ...formData, bank: e.target.value })
                  }
                  className="w-full border border-[#EEECE4] rounded-lg px-4 py-3 outline-none focus:border-[#244C3A]"
                >
                  <option value="">Select Bank</option>
                  <option value="HDFC Bank">HDFC Bank</option>
                  <option value="ICICI Bank">ICICI Bank</option>
                  <option value="Axis Bank">Axis Bank</option>
                  <option value="SBI Card">SBI Card</option>
                  <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                  <option value="Other">Other</option>
                </select>

              </div>

              {/* Card Name */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Card Name / Variant
                </label>

                <input
                  type="text"
                  value={formData.card}
                  onChange={(e) =>
                    setFormData({ ...formData, card: e.target.value })
                  }
                  placeholder="Example: HDFC Infinia"
                  className="w-full border border-[#EEECE4] rounded-lg px-4 py-3 outline-none focus:border-[#244C3A]"
                />

              </div>

              {/* Network */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Card Network
                </label>

                <select
                  value={formData.network}
                  onChange={(e) =>
                    setFormData({ ...formData, network: e.target.value })
                  }
                  className="w-full border border-[#EEECE4] rounded-lg px-4 py-3 outline-none focus:border-[#244C3A]"
                >
                  <option value="">Select Network</option>
                  <option value="Visa">Visa</option>
                  <option value="Mastercard">Mastercard</option>
                  <option value="RuPay">RuPay</option>
                  <option value="American Express">American Express</option>
                </select>

              </div>

              {/* Security Notice */}
              <div className="bg-[#F1F4EF] rounded-lg p-4">

                <p className="text-xs text-[#244C3A] leading-relaxed">
                  Security notice: Never enter your full card number, CVV, PIN
                  or OTP. CardBridge's prototype only records basic card
                  identification details.
                </p>

              </div>

              {error && (
                <p className="text-sm text-red-500">
                  {error}
                </p>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-2">

                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setError("");
                  }}
                  className="flex-1 border border-[#EEECE4] text-gray-600 py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-[#244C3A] text-white py-3 rounded-lg font-semibold hover:bg-[#315D49]"
                >
                  Add Card
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default CardholderDashboard;