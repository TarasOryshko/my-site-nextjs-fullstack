import { verifyAccessToken } from "@/lib/token";

export async function verifyAuth(req: Request) {
  const cookie = req.headers.get("cookie");
  if (!cookie) return console.log("❌ No cookies found");

  // Витягуємо access_token із cookies
  const match = cookie.match(/access_token=([^;]+)/);
  const token = match ? match[1] : null;

  if (!token) return console.log("❌ No access token found");

  try {
    // тут ми перевіряємо підпис токена
    const payload = await verifyAccessToken<{
      sub: string;
      email: string;
      role: string;
    }>(token);

    return payload;
  } catch (err) {
    console.error("❌ Token verification failed:", err);
    return null;
  }
}
