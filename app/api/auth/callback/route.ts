import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  AUTH_RESPONSE_HEADERS,
  GitHubUserProfile,
  renderAuthErrorHtml,
  renderAuthHandoffHtml,
  resolveCallbackUrl,
} from "@/lib/auth-handoff";

export const dynamic = "force-dynamic";

interface GitHubTokenResponse {
  access_token?: string;
  token_type?: string;
  scope?: string;
  error?: string;
  error_description?: string;
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const oauthError = searchParams.get("error");
  const oauthErrorDescription = searchParams.get("error_description");

  if (oauthError) {
    const message = oauthErrorDescription
      ? `${oauthError}: ${oauthErrorDescription}`
      : oauthError;
    return new NextResponse(renderAuthErrorHtml(message), {
      status: 400,
      headers: AUTH_RESPONSE_HEADERS,
    });
  }

  const code = searchParams.get("code")?.trim();
  if (!code) {
    return new NextResponse(
      renderAuthErrorHtml("Missing authorization code in GitHub OAuth callback."),
      { status: 400, headers: AUTH_RESPONSE_HEADERS }
    );
  }

  // Validate CSRF state when the flow originated from /api/auth/github
  const expectedState = request.cookies.get("codesync_oauth_state")?.value;
  const receivedState = searchParams.get("state");
  if (expectedState && expectedState !== receivedState) {
    const mismatchRes = new NextResponse(
      renderAuthErrorHtml("Invalid OAuth state parameter. Please initiate sign-in again."),
      { status: 403, headers: AUTH_RESPONSE_HEADERS }
    );
    mismatchRes.cookies.delete("codesync_oauth_state");
    return mismatchRes;
  }

  const clientId = process.env.GITHUB_CLIENT_ID?.trim();
  const clientSecret = process.env.GITHUB_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    return new NextResponse(
      renderAuthErrorHtml(
        "Server configuration error: GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET is missing."
      ),
      { status: 500, headers: AUTH_RESPONSE_HEADERS }
    );
  }

  const redirectUri = resolveCallbackUrl(request.nextUrl.origin);

  try {
    const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: redirectUri,
      }),
      cache: "no-store",
    });

    if (!tokenResponse.ok) {
      return new NextResponse(
        renderAuthErrorHtml(
          `GitHub token exchange failed with HTTP ${tokenResponse.status}.`
        ),
        { status: 502, headers: AUTH_RESPONSE_HEADERS }
      );
    }

    const tokenData = (await tokenResponse.json()) as GitHubTokenResponse;

    if (!tokenData.access_token) {
      const detail =
        tokenData.error_description ||
        tokenData.error ||
        "GitHub did not return an access_token.";
      return new NextResponse(renderAuthErrorHtml(detail), {
        status: 400,
        headers: AUTH_RESPONSE_HEADERS,
      });
    }

    const userResponse = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": `${siteConfig.brand.name}-Auth-Gateway`,
      },
      cache: "no-store",
    });

    if (!userResponse.ok) {
      return new NextResponse(
        renderAuthErrorHtml(
          `Failed to fetch GitHub user profile (HTTP ${userResponse.status}).`
        ),
        { status: 502, headers: AUTH_RESPONSE_HEADERS }
      );
    }

    const user = (await userResponse.json()) as GitHubUserProfile;

    const response = new NextResponse(
      renderAuthHandoffHtml({
        user,
        accessToken: tokenData.access_token,
      }),
      {
        status: 200,
        headers: AUTH_RESPONSE_HEADERS,
      }
    );

    if (expectedState) {
      response.cookies.delete("codesync_oauth_state");
    }

    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected OAuth gateway failure.";
    return new NextResponse(renderAuthErrorHtml(message), {
      status: 500,
      headers: AUTH_RESPONSE_HEADERS,
    });
  }
}
