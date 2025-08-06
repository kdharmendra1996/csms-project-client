import React, { useState } from "react";
import { toast } from "react-toastify";
import { MdEmail } from "react-icons/md";
import { HiArrowLeft } from "react-icons/hi";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email.");
      return;
    }

    try {
      setLoading(true);
      // TODO: Replace with actual API call
      await new Promise((res) => setTimeout(res, 1000)); // Simulate delay

      toast.success("Reset link sent! Please check your email.");
      setEmail("");
    } catch (error) {
      toast.error("Failed to send reset link. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-4">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-2xl border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-4 tracking-tight">
          Forgot Your Password
        </h2>
        <p className="text-center text-gray-600 mb-8 text-sm">
          Enter your email address. We will send a message with a code to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <MdEmail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="w-full pl-12 pr-4 py-3 border-b-2 border-gray-300 focus:outline-none focus:border-green-600 transition duration-300 text-gray-800 text-base"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 rounded-xl shadow-lg transition duration-300 disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-green-600 hover:text-green-800 font-medium transition"
          >
            <HiArrowLeft className="w-5 h-5" />
            Back to Login
          </a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
