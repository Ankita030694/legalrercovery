import crypto from "crypto";
import { Db, ObjectId } from "mongodb";
import { NextRequest } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "./auth";

export type MobileAccountType = "retail" | "managed";

export interface MobileTokenPayload {
  sub: string;
  email: string;
  name: string;
  role: string;
  accountType: MobileAccountType;
  typ: "mobile_bearer";
  iat: number;
  exp: number;
}

export interface MobileAuthPayload {
  token: string;
  expiresAt: string;
  accountType: MobileAccountType;
  user: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
}

/** 30-day lifetime for mobile app Bearer tokens (Blueprint Part 4). */
export const MOBILE_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

const SPECIAL_AMA_PHONE_PATTERN = /(8700343611|8130104447)$/;

function getSigningSecret(): string {
  const secret = (
    process.env.MOBILE_AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    ""
  ).trim();
  if (!secret) {
    throw new Error(
      "Mobile auth signing secret is not configured (NEXTAUTH_SECRET missing)."
    );
  }
  return secret;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input).toString("base64url");
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, "base64url").toString("utf8");
}

/**
 * Signs a 30-day HS256 Bearer token for the Flutter mobile app using Node's
 * built-in `crypto` (zero extra dependencies, zero impact on NextAuth cookies).
 */
export function signMobileBearerToken(params: {
  userId: string;
  email: string;
  name: string;
  role?: string;
  accountType: MobileAccountType;
}): { token: string; expiresAt: string } {
  const secret = getSigningSecret();
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + MOBILE_TOKEN_TTL_SECONDS;

  const header = base64UrlEncode(
    JSON.stringify({ alg: "HS256", typ: "JWT" })
  );
  const payload: MobileTokenPayload = {
    sub: params.userId,
    email: params.email,
    name: params.name || "User",
    role: params.role || "user",
    accountType: params.accountType,
    typ: "mobile_bearer",
    iat: nowSec,
    exp: expSec,
  };
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${header}.${encodedPayload}`;
  const signature = crypto
    .createHmac("sha256", secret)
    .update(signingInput)
    .digest("base64url");

  return {
    token: `${signingInput}.${signature}`,
    expiresAt: new Date(expSec * 1000).toISOString(),
  };
}

/**
 * Verifies a mobile Bearer token in constant time. Returns the decoded payload
 * when valid and unexpired, or `null` for any missing/invalid/expired token.
 */
export function verifyMobileBearerToken(
  rawToken: string | null | undefined
): MobileTokenPayload | null {
  if (!rawToken) return null;
  const trimmed = rawToken.trim();
  const parts = trimmed.split(".");
  if (parts.length !== 3) return null;

  let secret: string;
  try {
    secret = getSigningSecret();
  } catch {
    return null;
  }

  const [encodedHeader, encodedPayload, encodedSig] = parts;
  if (!encodedHeader || !encodedPayload || !encodedSig) return null;

  try {
    const expectedSig = crypto
      .createHmac("sha256", secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest();
    const providedSig = Buffer.from(encodedSig, "base64url");

    if (
      providedSig.length !== expectedSig.length ||
      !crypto.timingSafeEqual(providedSig, expectedSig)
    ) {
      return null;
    }

    const header = JSON.parse(base64UrlDecode(encodedHeader));
    if (header?.alg !== "HS256") return null;

    const payload = JSON.parse(
      base64UrlDecode(encodedPayload)
    ) as Partial<MobileTokenPayload>;

    if (
      payload?.typ !== "mobile_bearer" ||
      typeof payload.sub !== "string" ||
      !payload.sub.trim() ||
      typeof payload.exp !== "number"
    ) {
      return null;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp <= nowSec) {
      return null;
    }

    return {
      sub: payload.sub.trim(),
      email: typeof payload.email === "string" ? payload.email : "",
      name: typeof payload.name === "string" ? payload.name : "User",
      role: typeof payload.role === "string" ? payload.role : "user",
      accountType: payload.accountType === "managed" ? "managed" : "retail",
      typ: "mobile_bearer",
      iat: typeof payload.iat === "number" ? payload.iat : nowSec,
      exp: payload.exp,
    };
  } catch {
    return null;
  }
}

/** Extracts the raw token from an `Authorization: Bearer <token>` header. */
export function extractBearerToken(req: NextRequest): string | null {
  const header = req.headers.get("authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (!match) return null;
  const token = match[1].trim();
  return token.length > 0 ? token : null;
}

/**
 * Determines whether a user belongs to an AMA managed/enterprise account
 * (which hits Screen S16 on the v1 retail mobile app) or a standard retail user.
 */
export async function resolveMobileAccountType(
  db: Db,
  user: Record<string, any>
): Promise<MobileAccountType> {
  if (
    user.accountType === "managed" ||
    user.role === "admin" ||
    user.hasUnlimitedCases === true
  ) {
    return "managed";
  }

  const cleanPhone = String(user.phone || "").replace(/\D/g, "");
  if (SPECIAL_AMA_PHONE_PATTERN.test(cleanPhone)) {
    return "managed";
  }

  if (user._id) {
    const idCandidates: Array<ObjectId | string> = [user._id.toString()];
    if (user._id instanceof ObjectId) {
      idCandidates.push(user._id);
    }
    const representee = await db.collection("representees").findOne(
      { userId: { $in: idCandidates } },
      { projection: { _id: 1 } }
    );
    if (representee) {
      return "managed";
    }
  }

  return "retail";
}

/**
 * Builds the canonical 200 OK JSON payload returned by:
 * - `POST /api/mobile/auth/login`
 * - `POST /api/mobile/auth/exchange`
 * - `POST /api/mobile/auth/refresh`
 */
export async function buildMobileAuthPayload(
  db: Db,
  user: Record<string, any>
): Promise<MobileAuthPayload> {
  const userId = user._id.toString();
  const accountType = await resolveMobileAccountType(db, user);
  const { token, expiresAt } = signMobileBearerToken({
    userId,
    email: String(user.email || ""),
    name: String(user.name || "User"),
    role: typeof user.role === "string" ? user.role : "user",
    accountType,
  });

  return {
    token,
    expiresAt,
    accountType,
    user: {
      id: userId,
      name: String(user.name || "User"),
      email: String(user.email || ""),
      phone: String(user.phone || ""),
    },
  };
}

/**
 * Non-breaking session resolver for retail API routes shared between the
 * website and the Flutter app:
 * 1. Checks NextAuth web cookie (`getServerSession(authOptions)`) FIRST —
 *    preserving 100% identical behavior for all website requests.
 * 2. Falls back to `Authorization: Bearer <token>` ONLY when no web cookie
 *    session is present.
 */
export async function getApiSession(req: NextRequest) {
  const webSession = await getServerSession(authOptions);
  if (webSession && (webSession.user as any)?.id) {
    return webSession;
  }

  const rawToken = extractBearerToken(req);
  if (!rawToken) {
    return null;
  }

  const payload = verifyMobileBearerToken(rawToken);
  if (!payload) {
    return null;
  }

  return {
    user: {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    },
    expires: new Date(payload.exp * 1000).toISOString(),
  };
}
