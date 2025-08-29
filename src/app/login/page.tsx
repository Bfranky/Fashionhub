"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import Select from "@/components/ui/Select";

export default function LoginPage() {
  const { login } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "customer",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const success = await login({
      email: form.email,
      password: form.password,
      role: form.role as any,
    });

    if (!success) {
      alert("Invalid login credentials or role mismatch!");
    } else {
      const roleToRoute: Record<string, string> = {
        customer: "/dashboard/buyer",
        designer: "/dashboard/designer",
        vendor: "/dashboard/vendor",
        logistics: "/dashboard/logistics",
        admin: "/dashboard/admin",
      };

      window.location.href = roleToRoute[form.role] || "/";
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://plus.unsplash.com/premium_photo-1676586307591-f03fc75833a0?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0')",
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Glass Card */}
      <div className="relative z-10 w-full max-w-md p-8 bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/30">
        <h1 className="text-4xl font-bold text-center text-white mb-2 drop-shadow-lg">
          FashionHub
        </h1>
        <p className="text-center text-gray-200 mb-6">Login to your account</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/90 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/90 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Role Select (UI Component) */}
          <Select
            name="role"
            value={form.role}
            onChange={handleChange}
            label="Login As"
          >
            <option value="customer">👤 Customer</option>
            <option value="designer">✂️ Designer</option>
            <option value="vendor">📦 Vendor</option>
            <option value="logistics">🚚 Logistics</option>
            <option value="admin">🛠️ Admin</option>
          </Select>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        {/* Links */}
        <p className="text-center text-gray-200 mt-6">
          Don’t have an account?{" "}
          <a
            href="/register"
            className="text-blue-300 hover:underline font-medium"
          >
            Create one
          </a>
        </p>
      </div>
    </main>
  );
}
