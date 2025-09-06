"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

import Image from "next/image";
import Link from "next/link";
import Btn from "../components/Btn";

export default function CartPage() {
  const { cart, addQuantity, removeQuantity, removeFromCart, clearCart } =
    useCart();
  const router = useRouter();

  const total = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  if (cart.length === 0) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Your Cart</h1>
        <p>🛒 Your cart is empty.</p>
        <Link href="/">Go back to store</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Your Cart</h1>
      <div style={{ marginTop: "1rem", display: "grid", gap: "1rem" }}>
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "1rem",
            }}
          >
            {item.image && (
              <Image src={item.image} alt={item.name} width={80} height={60} />
            )}
            <div style={{ flex: 1 }}>
              <h3>{item.name}</h3>
              <p>
                ${item.price} × {item.quantity} ={" "}
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
              </p>
            </div>
            <div style={{ flex: 1 }}>
              <Btn onClickHandler={() => addQuantity(item.id)}>+</Btn>
              {item.quantity}
              <Btn onClickHandler={() => removeQuantity(item.id)}>-</Btn>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              style={{ background: "red", color: "white", padding: "0.5rem" }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "2rem" }}>Total: ${total}</h2>

      <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
        <button
          onClick={clearCart}
          style={{ background: "orange", color: "white", padding: "0.5rem" }}
        >
          Clear Cart
        </button>
        <button
          style={{ background: "green", color: "white", padding: "0.5rem" }}
          onClick={() => router.push("/checkout")}
          disabled={cart.length === 0}
        >
          Checkout
        </button>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <Link href="/">⬅ Back to store</Link>
      </div>
    </main>
  );
}
