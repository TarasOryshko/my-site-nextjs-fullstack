"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/hooks/useAuth";
import LogoutButton from "@/app/components/logoutButton";

function Header() {
  const { cart } = useCart();
  const { user, loading } = useAuth();
  const count = cart.length > 0 ? `(${cart.length})` : "";

  return (
    <header style={{ padding: "1rem", borderBottom: "1px solid #ddd" }}>
      <nav style={{ display: "flex", gap: "1rem" }}>
        <Link href="/">Store</Link>
        <Link href="/cart">Cart {count}</Link>
        <Link href="/admin/addProduct">+</Link>

        {loading ? (
          <span>Loading...</span>
        ) : user ? (
          <>
            <span>👋 {user.email}</span>
            <LogoutButton />
          </>
        ) : (
          <Link href="/auth/login">Sign In</Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
