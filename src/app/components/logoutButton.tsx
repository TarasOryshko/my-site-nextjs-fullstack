"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function LogoutButton() {
  const router = useRouter();
  const { refreshUser } = useAuth(); // щоб оновити стан user

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      await refreshUser(); // скидає user в null
      router.push("/auth/login"); // редірект без reload
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  return (
    <button style={{ cursor: "pointer" }} onClick={handleLogout}>
      Logout
    </button>
  );
}
