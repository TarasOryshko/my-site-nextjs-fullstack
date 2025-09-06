import { SignJWT, jwtVerify, JWTPayload } from "jose";

const accessKey = new TextEncoder().encode(process.env.ACCESS_SECRET!);
const refreshKey = new TextEncoder().encode(process.env.REFRESH_SECRET!);

const accessExp = process.env.ACCESS_TOKEN_TTL || "15m";
const refreshExp = process.env.REFRESH_TOKEN_TTL || "30d";

export type AccessPayload = { sub: string; email: string; role: string };
export type RefreshPayload = { sub: string; jti: string };

export const signAccessToken = async (
  payload: AccessPayload,
  exp = accessExp
) => {
  return await new SignJWT(payload as JWTPayload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(accessKey);
};

export const signRefreshToken = async (
  payload: RefreshPayload,
  exp = refreshExp
) => {
  return await new SignJWT(payload as JWTPayload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(refreshKey);
};

export const verifyAccessToken = async <T = JWTPayload>(token: string) => {
  const { payload } = await jwtVerify(token, accessKey);
  return payload as T;
};

export const verifyRefreshToken = async <T = JWTPayload>(token: string) => {
  const { payload } = await jwtVerify(token, refreshKey);
  return payload as T;
};
