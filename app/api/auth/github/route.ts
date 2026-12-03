import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  AUTH_RESPONSE_HEADERS,
  renderAuthErrorHtml,
  resolveCallbackUrl,
} from "@/lib/auth-handoff";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const clientId = process.env.GITHUB_CLIENT_ID?.trim();

  if (!clientId) {
    return new NextResponse(
      renderAuthErrorHtml(
        "Server configuration error: GITHUB_CLIENT_ID is not set in environment variables."
      ),
      { status: 500, headers: AUTH_RESPONSE_HEADERS }
    );
  }

  const state =
    request.nextUrl.searchParams.get("state")?.trim() ||
    crypto.randomBytes(24).toString("hex");
  const redirectUri = resolveCallbackUrl(request.nextUrl.origin);

  const githubAuthUrl = new URL("https://github.com/login/oauth/authorize");
  githubAuthUrl.searchParams.set("client_id", clientId);
  githubAuthUrl.searchParams.set("redirect_uri", redirectUri);
  githubAuthUrl.searchParams.set("scope", siteConfig.authGateway.scopes);
  githubAuthUrl.searchParams.set("state", state);
  if (request.nextUrl.searchParams.get("source") === "desktop") {
    githubAuthUrl.searchParams.set("prompt", "select_account");
  }

  const response = NextResponse.redirect(githubAuthUrl.toString(), { status: 302 });
  response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  response.cookies.set("codesync_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/api/auth/callback",
    maxAge: 60 * 10,
  });

  return response;
}
