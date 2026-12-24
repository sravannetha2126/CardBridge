import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Eye, EyeOff } from "lucide-react";

function CardholderSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-lg">

        <Link to="/" className="inline-flex items-center gap-2 text-sm mb-6 text-[#252824]">
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-[#EEECE4] shadow-sm">

          <div className="flex justify-center items-center gap-2 mb-6">
            <CreditCard size={28} className="text-[#244C3A]" />
            <h1 className="text-2xl font-bold text-[#244C3A]">
              CARDBRIDGE.
            </h1>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#252824]">
              Join as a Cardholder
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Register your account and connect with customers looking for better deals.
            </p>
          </div>

          <form className="space-y-5">

            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Contact Number
              </label>
              <input
                type="tel"
                placeholder="Enter your contact number"
                className="w-full px-4 py-3 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  className="w-full px-4 py-3 pr-12 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  className="w-full px-4 py-3 pr-12 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A]"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#244C3A] text-white py-3 rounded-lg font-semibold hover:bg-[#193A2B] transition"
            >
              Create Cardholder Account
            </button>

          </form>

          <p className="text-center text-sm text-gray-500 mt-7">
            Already have an account?{" "}
            <Link to="/login" className="text-[#244C3A] font-semibold hover:underline">
              Login
            </Link>
          </p>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 CardBridge Technologies. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default CardholderSignup;