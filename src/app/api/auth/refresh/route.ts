import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  verifyRefreshToken,
  signAccessToken,
  signRefreshToken,
} from "@/lib/token";
import { sha256 } from "@/lib/hash";
import { cookieOpts } from "@/lib/cookies";

const accessExp = process.env.ACCESS_TOKEN_TTL || "15m";
const refreshExp = process.env.REFRESH_TOKEN_TTL || "30d";

export async function POST(req: Request) {
  const cookie = req.headers.get("cookie") || "";
  const refresh = cookie
    .split(";")
    .find((c) => c.trim().startsWith("refresh_token="))
    ?.split("=")[1];

  if (!refresh)
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });

  try {
    const payload = await verifyRefreshToken<{ sub: string; jti: string }>(
      refresh
    );

    // перевірити у БД, що токен існує, не відкликаний і не прострочений
    const record = await prisma.refreshToken.findFirst({
      where: {
        userId: payload.sub,
        tokenHash: sha256(refresh),
        revoked: false,
        expiresAt: { gt: new Date() },
      },
    });

    if (!record)
      return NextResponse.json({ error: "Invalid refresh" }, { status: 401 });

    // РОТАЦІЯ: відкликаємо старий і видаємо новий refresh + новий access
    await prisma.refreshToken.update({
      where: { id: record.id },
      data: { revoked: true },
    });

    const newJti = crypto.randomUUID();
    const newRefresh = await signRefreshToken(
      { sub: payload.sub, jti: newJti },
      refreshExp
    );
    await prisma.refreshToken.create({
      data: {
        userId: payload.sub,
        tokenHash: sha256(newRefresh),
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        replacedByToken: newJti,
      },
    });

    // новий access (короткий)
    const user = await prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user)
      return NextResponse.json({ error: "User not found" }, { status: 401 });

    const newAccess = await signAccessToken(
      { sub: user.id, email: user.email, role: user.role },
      accessExp
    );

    const res = NextResponse.json({ ok: true });
    res.cookies.set("access_token", newAccess, {
      ...cookieOpts,
      maxAge: 60 * 15,
    });
    res.cookies.set("refresh_token", newRefresh, {
      ...cookieOpts,
      maxAge: 60 * 60 * 24 * 30,
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Refresh verify failed" },
      { status: 401 }
    );
  }
}
