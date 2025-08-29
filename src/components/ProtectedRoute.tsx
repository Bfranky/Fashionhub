// src/components/ProtectedRoute.tsx
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login"); // not logged in → redirect to login
    } else if (allowedRoles && !allowedRoles.includes(user.role)) {
      router.push("/unauthorized"); // logged in but wrong role → block
    }
  }, [user, router, allowedRoles]);

  if (!user) return null; // render nothing until redirect finishes
  if (allowedRoles && !allowedRoles.includes(user.role)) return null;

  return <>{children}</>;
}
