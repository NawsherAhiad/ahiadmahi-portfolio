import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

const password = process.env.PORTFOLIO_ADMIN_PASSWORD ?? "";
const hash = (value: string) => createHash("sha256").update(value).digest();
const key = hash("portfolio-session:" + password);
export const configured = password.length >= 24;
export async function authorized() {
  const token = (await cookies()).get("portfolio_session")?.value;
  if (!configured || !token) return false;
  try {
    await jwtVerify(token, key, {
      algorithms: ["HS256"],
      audience: "portfolio-admin",
    });
    return true;
  } catch {
    return false;
  }
}
export async function login(value: string) {
  if (!configured || !timingSafeEqual(hash(password), hash(value)))
    return false;
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setAudience("portfolio-admin")
    .setExpirationTime("4h")
    .sign(key);
  (await cookies()).set("portfolio_session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 14400,
    path: "/",
  });
  return true;
}
