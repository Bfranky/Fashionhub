"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RoleGate({
  role,
  children,
}: {
  role: string;
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth(); // ✅ also get loading
  const router = useRouter();

  useEffect(() => {
    if (loading) return; // ✅ wait until AuthProvider finishes
    if (!user) {
      router.replace("/auth/login");
    } else if (user.role !== role) {
      router.replace(`/dashboard/${user.role}`);
    }
  }, [user, role, router, loading]);

  // Optionally show nothing or a loader while checking
  if (loading) return null; // or <Spinner />

  return <>{children}</>;
}
