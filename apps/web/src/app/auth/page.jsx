"use client";

import { useState } from "react";
import { Rocket, Star, Moon, Sparkles } from "lucide-react";

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isSignUp ? "/api/auth/signup" : "/api/auth/signin";
      const body = isSignUp
        ? {
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }
        : { email: formData.email, password: formData.password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      // Store user in localStorage
      localStorage.setItem("xploreUser", JSON.stringify(data.user));

      // Redirect to dashboard
      window.location.href = "/dashboard";
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Star
          className="absolute top-20 left-10 text-[#FFD166] opacity-60 animate-pulse"
          size={24}
        />
        <Star
          className="absolute top-40 right-20 text-[#A5D8FF] opacity-40 animate-pulse"
          size={16}
        />
        <Moon
          className="absolute bottom-20 left-20 text-[#6DCFF6] opacity-50"
          size={32}
        />
        <Sparkles
          className="absolute top-1/3 right-10 text-[#F4976C] opacity-60 animate-pulse"
          size={20}
        />
        <Star
          className="absolute bottom-40 right-40 text-[#FFD166] opacity-50 animate-pulse"
          size={20}
        />
        <Sparkles
          className="absolute top-60 left-1/4 text-[#A5D8FF] opacity-40 animate-pulse"
          size={16}
        />
      </div>

      {/* Auth Card */}
      <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl shadow-2xl p-8 md:p-12 w-full max-w-md relative z-10">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-gradient-to-br from-[#6DCFF6] to-[#F4976C] rounded-full p-4">
              <Rocket className="text-white" size={48} />
            </div>
          </div>
          <h1 className="font-poppins font-bold text-3xl md:text-4xl text-[#1a1a2e] dark:text-white mb-2">
            xPloreSpace
          </h1>
          <p className="font-inter text-sm text-[#6B7280] dark:text-[#9CA3AF]">
            Start your cosmic learning adventure!
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex bg-[#F3F4F6] dark:bg-[#262626] rounded-full p-1 mb-6">
          <button
            onClick={() => {
              setIsSignUp(true);
              setError("");
            }}
            className={`flex-1 py-3 rounded-full font-inter font-semibold text-sm transition-all duration-200 ${
              isSignUp
                ? "bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white shadow-md"
                : "text-[#6B7280] dark:text-[#9CA3AF]"
            }`}
          >
            Sign Up
          </button>
          <button
            onClick={() => {
              setIsSignUp(false);
              setError("");
            }}
            className={`flex-1 py-3 rounded-full font-inter font-semibold text-sm transition-all duration-200 ${
              !isSignUp
                ? "bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white shadow-md"
                : "text-[#6B7280] dark:text-[#9CA3AF]"
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block font-inter font-medium text-sm text-[#374151] dark:text-[#E5E7EB] mb-2">
                Your Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] dark:border-[#374151] bg-white dark:bg-[#262626] text-[#1F2937] dark:text-white font-inter text-base focus:outline-none focus:ring-2 focus:ring-[#6DCFF6] transition-all"
                placeholder="Enter your name"
              />
            </div>
          )}

          <div>
            <label className="block font-inter font-medium text-sm text-[#374151] dark:text-[#E5E7EB] mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] dark:border-[#374151] bg-white dark:bg-[#262626] text-[#1F2937] dark:text-white font-inter text-base focus:outline-none focus:ring-2 focus:ring-[#6DCFF6] transition-all"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block font-inter font-medium text-sm text-[#374151] dark:text-[#E5E7EB] mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full px-4 py-3 rounded-xl border border-[#D1D5DB] dark:border-[#374151] bg-white dark:bg-[#262626] text-[#1F2937] dark:text-white font-inter text-base focus:outline-none focus:ring-2 focus:ring-[#6DCFF6] transition-all"
              placeholder="Enter your password"
            />
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 px-4 py-3 rounded-xl font-inter text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#6DCFF6] to-[#F4976C] text-white font-poppins font-bold text-lg py-4 rounded-xl hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading
              ? "Loading..."
              : isSignUp
                ? "🚀 Start My Journey"
                : "🌟 Launch to Space"}
          </button>
        </form>

        {/* Footer Text */}
        <p className="text-center text-xs text-[#6B7280] dark:text-[#9CA3AF] mt-6 font-inter">
          A safe space for young explorers aged 4-14 years
        </p>
      </div>

      {/* Floating Animations */}
      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
