// import { NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
// import bcrypt from "bcrypt";
// import { SignJWT } from "jose";

// const JWT_SECRET = new TextEncoder().encode(
//   process.env.JWT_SECRET || "supersecret"
// );

// export async function POST(req: Request) {
//   try {
//     const { email, password } = await req.json();

//     const user = await prisma.user.findUnique({ where: { email } });
//     if (!user) {
//       return NextResponse.json(
//         { error: "Неправильний логін або пароль" },
//         { status: 401 }
//       );
//     }

//     const isValid = await bcrypt.compare(password, user.password);
//     if (!isValid) {
//       return NextResponse.json(
//         { error: "Неправильний логін або пароль" },
//         { status: 401 }
//       );
//     }

//     // створюємо JWT токен через jose
//     const token = await new SignJWT({
//       id: user.id,
//       email: user.email,
//       role: user.role,
//     })
//       .setProtectedHeader({ alg: "HS256" })
//       .setExpirationTime("7d")
//       .sign(JWT_SECRET);

//     // зберігаємо токен у cookie
//     const response = NextResponse.json({ message: "Успішний вхід", user });
//     response.cookies.set("token", token, {
//       httpOnly: true,
//       secure: true,
//       path: "/",
//       maxAge: 60 * 60 * 24 * 7, // 7 днів
//     });

//     return response;
//   } catch (error) {
//     console.error(error);
//     return NextResponse.json({ error: "Server error" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { signAccessToken, signRefreshToken } from "@/lib/token";
import { sha256 } from "@/lib/hash";
import { cookieOpts } from "@/lib/cookies";

const accessExp = process.env.ACCESS_TOKEN_TTL || "15m";
const refreshExp = process.env.REFRESH_TOKEN_TTL || "30d";

export async function POST(req: Request) {
  const { email, password } = await req.json();

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user)
    return NextResponse.json({ error: "Невірні дані" }, { status: 401 });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return NextResponse.json({ error: "Невірні дані" }, { status: 401 });

  // access (15m) + refresh (30d)
  const access = await signAccessToken(
    { sub: user.id, email: user.email, role: user.role },
    accessExp
  );

  const jti = crypto.randomUUID();
  const refresh = await signRefreshToken({ sub: user.id, jti }, refreshExp);

  // зберегти refresh у БД (тільки хеш)
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
  await prisma.refreshToken.create({
    data: {
      userId: user.id,
      tokenHash: sha256(refresh),
      expiresAt,
    },
  });

  const res = NextResponse.json({ message: "OK" });
  res.cookies.set("access_token", access, { ...cookieOpts, maxAge: 60 * 15 }); // 15 хв
  res.cookies.set("refresh_token", refresh, {
    ...cookieOpts,
    maxAge: 60 * 60 * 24 * 30,
  }); // 30 днів
  return res;
}
