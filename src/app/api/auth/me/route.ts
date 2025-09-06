import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyAccessToken } from "@/lib/token";

export async function GET(req: Request) {
  try {
    const cookie = req.headers.get("cookie") || "";
    const access = cookie
      .split(";")
      .find((c) => c.trim().startsWith("access_token="))
      ?.split("=")[1];

    if (!access) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const payload = await verifyAccessToken<{ sub: string }>(access);

    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      select: { id: true, email: true, name: true, role: true },
    });

    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("❌ auth/me error:", error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
