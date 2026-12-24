import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, CreditCard } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-[#252824] mb-8 hover:text-[#244C3A]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        {/* Login Card */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-sm border border-[#EEECE4]">

          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <CreditCard size={30} className="text-[#244C3A]" />
            <h1 className="text-2xl font-bold tracking-tight text-[#244C3A]">
              CARDBRIDGE.
            </h1>
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#252824]">
              Welcome Back
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              Sign in to continue to your CardBridge account.
            </p>
          </div>

          {/* Login Form */}
          <form className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[#252824]">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A] transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2 text-[#252824]">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 pr-12 border border-[#DDDCD5] rounded-lg outline-none focus:border-[#244C3A] transition"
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

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-[#244C3A] font-medium hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-[#244C3A] text-white py-3 rounded-lg font-semibold hover:bg-[#193A2B] transition"
            >
              Login
            </button>

          </form>

          {/* Signup Links */}
          <div className="mt-8 text-center text-sm text-gray-500">
            Don't have an account?
          </div>

          <div className="mt-4 flex flex-col gap-3">

            <Link
              to="/signup/customer"
              className="w-full text-center border border-[#244C3A] text-[#244C3A] py-3 rounded-lg font-medium hover:bg-[#F1F4EF] transition"
            >
              Register as Customer
            </Link>

            <Link
              to="/signup/cardholder"
              className="w-full text-center border border-[#DDDCD5] text-[#252824] py-3 rounded-lg font-medium hover:bg-[#F8F7F2] transition"
            >
              Register as Cardholder
            </Link>

          </div>

        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2026 CardBridge Technologies. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;