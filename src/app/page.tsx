"use client";

import { motion } from "framer-motion";

export default function Landing() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Animated background (use inline backgroundImage to avoid Tailwind/url resolution problems) */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/image/fashion.jpg')", // put fashion.jpg inside /public/fashion.jpg
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-6">
        <div className="max-w-2xl w-full text-center space-y-6 bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-white/20">
          <h1 className="text-5xl font-extrabold text-white tracking-tight">
            FashionHub
          </h1>
          <p className="text-lg text-gray-200">
            Discover custom pieces from top designers — one seamless flow from
            materials to delivery.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a
              href="/login"
              className="px-6 py-3 rounded-xl bg-black text-white font-semibold shadow-lg hover:bg-gray-800 transition"
            >
              Login
            </a>
            <a
              href="/register"
              className="px-6 py-3 rounded-xl bg-white text-black font-semibold shadow-lg hover:bg-gray-100 transition border"
            >
              Create Account
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
