"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Btn from "@/app/components/Btn";

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
}

export default function ProductClient({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <main style={{ padding: "2rem" }}>
      <Link href="/">⬅ Back to store</Link>
      <h1>{product.name}</h1>
      {product.image && (
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
        />
      )}
      <p>{product.description}</p>
      <p>${product.price}</p>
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
    </main>
  );
}
