"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { Role } from "@/lib/roles";
import { addUser, findUserByEmail, validateLogin, ensureSeed } from "@/lib/db";
import { lsGet, lsSet } from "@/lib/storage";
import { useRouter } from "next/navigation";

export type AuthUser = { id: string; name: string; email: string; role: Role };

const getDashboardPath = (role: string) => {
  switch (role) {
    case "admin": return "/dashboard/admin";
    case "designer": return "/dashboard/designer";
    case "vendor": return "/dashboard/vendor";
    case "logistics": return "/dashboard/logistics";
    case "buyer": return "/dashboard/buyer";
    default: return "/dashboard/buyer";
  }
};

type AuthCtx = {
  user: AuthUser | null;
  loading: boolean;
  login: (data: { email: string; password: string; role?: Role }) => Promise<boolean>;
  register: (data: { name: string; email: string; password: string; role: Role }) => Promise<boolean>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | undefined>(undefined);
const USER_KEY = "fh_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load user from IndexedDB
  useEffect(() => {
    (async () => {
      await ensureSeed();
      const saved = await lsGet<AuthUser | null>(USER_KEY, null);
      if (saved) setUser(saved);
      setLoading(false);
    })();
  }, []);

  // Login
  const login: AuthCtx["login"] = async ({ email, password, role }) => {
    const u = await validateLogin(email, password);
    if (!u) return false;
    if (role && u.role !== role) return false;

    const authU: AuthUser = { id: u.id, name: u.name, email: u.email, role: u.role };
    setUser(authU);
    await lsSet(USER_KEY, authU);
    router.replace(getDashboardPath(authU.role));
    return true;
  };

  // Register
  const register: AuthCtx["register"] = async ({ name, email, password, role }) => {
    const exists = await findUserByEmail(email);
    if (exists) return false;

    const id = "u" + Math.random().toString(36).slice(2, 9);
    await addUser({ id, name, email, password, role });

    const authU: AuthUser = { id, name, email, role };
    setUser(authU);
    await lsSet(USER_KEY, authU);
    router.replace(getDashboardPath(role));
    return true;
  };

  // Logout
  const logout = async () => {
    setUser(null);
    await lsSet(USER_KEY, null);
    router.replace("/auth/login");
  };

  const value = useMemo(() => ({ user, loading, login, register, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Hook
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
