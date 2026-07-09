import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const proxy = createMiddleware(routing);

export default proxy;

export const config = {
  // Match all pathnames except API routes, Next.js internals and static files
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
