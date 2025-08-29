"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/paths";
import { useAuth } from "@/context/AuthContext";

export default function RoleNav() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (!user) return null; // no nav for unauth users

  const links = navLinks[user.role] || [];

  return (
    <nav className="w-full bg-gray-800 text-white px-6 py-3 flex items-center justify-between">
      {/* Logo / Brand */}
      <Link href="/" className="text-lg font-bold">
        FashHub
      </Link>

      {/* Links */}
      <div className="flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hover:underline ${
              pathname === link.href ? "font-semibold text-green-400" : ""
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* User Section */}
      <div className="flex items-center gap-3">
        <span className="text-sm">Hi, {user.name}</span>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
