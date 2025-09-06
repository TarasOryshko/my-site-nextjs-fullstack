"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import Btn from "../components/Btn";

type Product = {
  id: string;
  name: string;
  price: number;
  image?: string;
  category: {
    name: string;
  };
};

interface MainProps {
  products: Product[];
}

function MainPage({ products }: MainProps) {
  const { addToCart } = useCart();

  if (products.length === 0) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>🛒 My E-Commerce Store</h1>
        <p>No products available.</p>
      </main>
    );
  }
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>🛒 My E-Commerce Store</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              display: "flex",
              flexDirection: "column",
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "1rem",
              color: "inherit",
            }}
          >
            <Link
              href={`/products/${product.id}`}
              style={{
                textDecoration: "none",
              }}
            >
              {product.image && (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={200}
                  height={150}
                />
              )}
            </Link>
            <h3>{product.name}</h3>
            <p>
              <strong>${product.price}</strong>
            </p>
            <p style={{ fontSize: "0.85rem", color: "#666" }}>
              Category: {product.category.name}
            </p>
            <div>
              <Btn
                onClickHandler={() =>
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    quantity: 1,
                    image: product.image,
                  })
                }
              >
                Add to cart
              </Btn>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default MainPage;
