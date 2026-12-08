import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// Portal pages that public marketing pages link to ("Open Self-Serve Portal",
// "Manage Representees"). A visitor without an account can't use them, and only
// finds out after filling in the whole form, so send them to the sign-up form instead.
const SIGNUP_FIRST_PATHS = ["/user/new-recovery", "/user/representees"];

export default withAuth(
  function middleware(req) {
    const { pathname } = req.nextUrl;

    if (pathname.startsWith("/user") && !req.nextauth.token) {
      const isSignupFirst = SIGNUP_FIRST_PATHS.some(
        (p) => pathname === p || pathname.startsWith(`${p}/`)
      );
      const target = req.nextUrl.clone();
      target.pathname = isSignupFirst ? "/contact" : "/login";
      target.search = "";
      return NextResponse.redirect(target);
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // /authority/* is admin-only. /user/* is let through here and handled above,
      // so logged-out visitors are redirected instead of sent to the admin login.
      authorized: ({ token, req }) => {
        if (req.nextUrl.pathname.startsWith("/user")) return true;
        return token?.role === "admin";
      },
    },
    pages: {
      signIn: "/nullify",
    },
    secret: process.env.NEXTAUTH_SECRET,
  }
);

export const config = {
  matcher: ["/authority/:path*", "/user/:path*"],
};
