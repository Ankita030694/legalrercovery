import type { NextRequest } from "next/server";
import { ObjectId, type Db } from "mongodb";
import { getApiSession } from "./mobile-auth";

/**
 * Loads a case the signed-in user may act on: their own, or any case for an admin.
 * Works for website sessions and app bearer tokens.
 */
export async function loadOwnCase(
  req: NextRequest,
  db: Db,
  caseDbId: unknown
): Promise<{ caseDoc: any; userId: string; isAdmin: boolean } | { error: string; status: number }> {
  const session = await getApiSession(req);
  const sessionUser = session?.user as any;
  if (!sessionUser?.id) return { error: "Please log in first.", status: 401 };
  if (typeof caseDbId !== "string" || !ObjectId.isValid(caseDbId)) return { error: "Invalid case.", status: 400 };

  const caseDoc = await db.collection("cases").findOne({ _id: new ObjectId(caseDbId) });
  if (!caseDoc) return { error: "Case not found.", status: 404 };

  const isAdmin =
    sessionUser.id === "admin-env-root" || sessionUser.role === "admin" || sessionUser.email === "admin@legalrecovery.in";
  if (!isAdmin && String(caseDoc.userId) !== String(sessionUser.id)) {
    return { error: "Case not found.", status: 404 };
  }
  return { caseDoc, userId: String(sessionUser.id), isAdmin };
}
