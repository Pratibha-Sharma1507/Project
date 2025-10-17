import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    // Static signup simulation
    setTimeout(() => {
      navigate("/login");
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#0f111a] text-white">
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-[#1a1d29] rounded-2xl shadow-lg border border-[#2c3243] p-6">
          <h2 className="text-2xl font-semibold text-center text-[#26c6da] mb-2">
            Create Account 
          </h2>
          <p className="text-gray-400 text-center mb-6 text-sm">
            Join the stock trading community today
          </p>

          <form className="space-y-4" onSubmit={handleSignup}>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                required
                className="w-full bg-[#0f111a] border border-[#2c3243] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#26c6da]"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                required
                className="w-full bg-[#0f111a] border border-[#2c3243] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#26c6da]"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  className="w-full bg-[#0f111a] border border-[#2c3243] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#26c6da]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-[#26c6da]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#7e57c2] to-[#26c6da] text-white font-medium py-2.5 rounded-lg hover:opacity-90 transition-all duration-200"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-gray-400 text-xs mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-[#26c6da] hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

    </div>
  );
}
