import jwt from "jsonwebtoken";

function jwtExpireSeconds(): number {
  const e = process.env.JWT_EXPIRE || "7d";
  const d = e.match(/^(\d+)d$/i);
  if (d) return parseInt(d[1], 10) * 86400;
  const h = e.match(/^(\d+)h$/i);
  if (h) return parseInt(h[1], 10) * 3600;
  return 7 * 86400;
}

export function generateToken(userId: string): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not set");
  return jwt.sign({ sub: userId }, secret, { expiresIn: jwtExpireSeconds() });
}
