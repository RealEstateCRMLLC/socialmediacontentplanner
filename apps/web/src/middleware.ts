import { withAuth } from "next-auth/middleware";

// Mount-aware sign-in: behind the /contentplanner nginx mount, a bare
// "/login" redirect lands on the MAIN CRM (404). NEXTAUTH_URL already
// carries the public mount, so derive the absolute sign-in URL from it.
const signIn = process.env.NEXTAUTH_URL
  ? `${process.env.NEXTAUTH_URL.replace(/\/$/, "")}/login`
  : "/login";

// v0.67.119 — mount-aware matcher + provider-gated wall.
//
// WHY the matcher lists BOTH bare and "/contentplanner/"-prefixed forms:
// this app serves under basePath "/contentplanner"; depending on which side
// of the mount strips the prefix, middleware sees "/dashboard" or
// "/contentplanner/dashboard". The bare-only matcher missed the mounted form
// entirely — measured 2026-12-08: /dashboard, /finance, /settings,
// /campaigns and /ai-studio ALL served 200 to anonymous visitors (the wall
// was dead in production). Listing both forms is fail-closed under either
// routing model.
//
// WHY the wall is provider-gated (not unconditional): with no sign-in method
// configured yet (main-repo OWNER_DECISIONS #4 "ContentPlanner login
// method"), an unconditional wall would make this UI unreachable for EVERYONE
// — redirects into a "Sign-in is not configured…" dead end. The wall now
// activates exactly when sign-in becomes possible, using the SAME sentinel as
// src/lib/auth.ts (the GitHub provider is only included when GITHUB_ID and
// GITHUB_SECRET are both set). Exposure in the meantime is documented in the
// main repo: CHANGELOG v0.67.119 + TODO.md (UI shell only — this app has zero
// data API routes; all real data sits behind the main CRM's session +
// workspace auth).
//
// ACTIVATION NOTE (do not forget): when decision #4 lands and GITHUB_* are
// set, verify the wall end-to-end (anonymous GET /contentplanner/dashboard
// must redirect to the mount-prefixed /contentplanner/login) and update the
// main repo's deploy/verify-live-prod.mjs CP probe, which still expects 200
// on that path while the wall is disarmed.
const signInConfigured = Boolean(process.env['GITHUB_ID'] && process.env['GITHUB_SECRET']);

const guarded = withAuth({
  pages: {
    signIn,
  },
});

// Passthrough while sign-in is unconfigured: returning undefined from
// middleware lets the request continue (documented exposure, see above).
export default signInConfigured
  ? guarded
  : function passthroughWhileSignInUnconfigured() {
      return undefined;
    };

export const config = {
  matcher: [
    // Bare forms (nginx strips the mount before the router).
    "/dashboard/:path*",
    "/settings/:path*",
    "/finance/:path*",
    "/campaigns/:path*",
    "/ai-studio/:path*",
    // Mounted forms (basePath retained through middleware).
    "/contentplanner/dashboard/:path*",
    "/contentplanner/settings/:path*",
    "/contentplanner/finance/:path*",
    "/contentplanner/campaigns/:path*",
    "/contentplanner/ai-studio/:path*",
  ],
};
