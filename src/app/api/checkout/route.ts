import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, email, address, cart } = await req.json();

    if (!cart || cart.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    interface CartItem {
      id: string;
      name: string;
      price: number;
      quantity: number;
    }

    const total = cart.reduce(
      (sum: number, item: CartItem) => sum + item.price * item.quantity,
      0
    );

    const order = await prisma.order.create({
      data: {
        name,
        email,
        address,
        total,
        user: {
          // Replace this with the correct logic to connect or create a user
          // For example, if you have a userId, use connect: { id: userId }
          // Here, we'll create a new user with the provided email and name
          create: {
            name,
            email,
            password: "defaultPassword123", // Replace with a secure password or generate one
          },
        },
        items: {
          create: cart.map((item: CartItem) => ({
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        },
      },
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
