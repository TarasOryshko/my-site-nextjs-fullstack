"use client";

import { useEffect, useState, useCallback } from "react";

type User = {
  id: string;
  email: string;
  name?: string;
  role: "USER" | "ADMIN";
};

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // 1. пробуємо /auth/me
      let res = await fetch("/api/auth/me");
      const data = await res.json();

      if (data.user) {
        setUser(data.user);
        return;
      }

      // 2. якщо user = null → пробуємо /auth/refresh
      res = await fetch("/api/auth/refresh", { method: "POST" });
      if (res.ok) {
        // після оновлення токенів ще раз пробуємо /auth/me
        const meRes = await fetch("/api/auth/me");
        const meData = await meRes.json();
        setUser(meData.user ?? null);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("❌ useAuth error:", err);
      setError("Auth error");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, loading, error, refreshUser: fetchUser };
}
