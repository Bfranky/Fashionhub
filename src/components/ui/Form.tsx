import React from "react";

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm text-gray-700">{label}</span>
      {children}
    </label>
  );
}

export function Text(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring"
      {...props}
    />
  );
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  return (
    <select
      className="w-full rounded-xl border px-3 py-2 focus:outline-none focus:ring"
      {...props}
    />
  );
}

export function Button(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      className="w-full rounded-xl bg-black text-white py-2 px-4 hover:bg-gray-800 transition"
      {...props}
    />
  );
}
