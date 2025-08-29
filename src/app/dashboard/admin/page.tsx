// src/app/dashboard/admin/page.tsx
"use client";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminDashboard() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <main className="p-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p>Only admins can see this page.</p>
      </main>
    </ProtectedRoute>
  );
}

