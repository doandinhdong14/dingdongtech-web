"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Permission } from "@/lib/rbac";
import type { SafeUser } from "@/lib/db";

interface AuthContextValue {
  user: SafeUser | null;
  permissions: Permission[];
  loading: boolean;
  needsAdminSetup: boolean;
  requiresSetupKey: boolean;
  storage: "postgres" | "local";
  refreshAuth: () => Promise<void>;
  setAuthSession: (user: SafeUser | null, permissions?: Permission[]) => void;
  logout: (allDevices?: boolean) => Promise<void>;
  hasPermission: (permission: Permission) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SafeUser | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  const [requiresSetupKey, setRequiresSetupKey] = useState(false);
  const [storage, setStorage] = useState<"postgres" | "local">("postgres");

  const refreshAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      setUser(data.user || null);
      setPermissions(Array.isArray(data.permissions) ? data.permissions : []);
      setNeedsAdminSetup(Boolean(data.needsAdminSetup));
      setRequiresSetupKey(Boolean(data.requiresSetupKey));
      if (data.storage === "local" || data.storage === "postgres") {
        setStorage(data.storage);
      }
    } catch {
      // Keep existing state on transient error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const setAuthSession = useCallback(
    (nextUser: SafeUser | null, nextPermissions: Permission[] = []) => {
      setUser(nextUser);
      setPermissions(nextPermissions);
      if (nextUser?.role === "admin") {
        setNeedsAdminSetup(false);
      }
      setLoading(false);
    },
    []
  );

  const logout = useCallback(async (allDevices = false) => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ allDevices }),
      });
    } finally {
      setUser(null);
      setPermissions([]);
    }
  }, []);

  const hasPermission = useCallback(
    (permission: Permission) => permissions.includes(permission),
    [permissions]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        permissions,
        loading,
        needsAdminSetup,
        requiresSetupKey,
        storage,
        refreshAuth,
        setAuthSession,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
