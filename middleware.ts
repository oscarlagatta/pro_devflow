import { auth } from "@/auth";
import ROUTES from "@/constants/route";

export default auth((req) => {
  const { nextUrl, auth } = req;
  const isLoggedIn = !!auth;

  const isAuthRoute = nextUrl.pathname.startsWith(ROUTES.SIGN_IN) ||
                      nextUrl.pathname.startsWith(ROUTES.SIGN_UP);

  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL(ROUTES.HOME, nextUrl));
    }
    return;
  }

  // Protect all other routes - require authentication
  if (!isLoggedIn) {
    return Response.redirect(new URL(ROUTES.SIGN_IN, nextUrl));
  }
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icons).*)"],
};
