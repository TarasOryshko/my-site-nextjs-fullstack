import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sha256 } from "@/lib/hash";

export async function POST(req: Request) {
  // забираємо refresh токен з cookie
  const cookie = req.headers.get("cookie") || "";
  const refresh = cookie
    .split(";")
    .find((c) => c.trim().startsWith("refresh_token="))
    ?.split("=")[1];

  if (refresh) {
    await prisma.refreshToken.updateMany({
      where: { tokenHash: sha256(refresh), revoked: false },
      data: { revoked: true },
    });
  }

  const res = NextResponse.json({ message: "Logged out" });
  res.cookies.set("access_token", "", {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 0,
  });
  res.cookies.set("refresh_token", "", {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 0,
  });
  return res;
}
