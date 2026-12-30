import { getServerSession } from 'next-auth/next';
import { authOptions } from './auth';

/** Lets signed-in admins through. Returns the answer to send when the visitor is not one. */
export async function requireAdmin(): Promise<Response | null> {
  const session = await getServerSession(authOptions);
  if ((session?.user as { role?: string } | undefined)?.role === 'admin') return null;
  return Response.json({ error: 'Please sign in as an admin and try again.' }, { status: 401 });
}
