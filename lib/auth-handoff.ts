import { siteConfig } from "@/config/site";

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
}

export function getSiteOrigin(fallbackOrigin: string): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured !== "https://yourdomain.com") {
    return configured.replace(/\/+$/, "");
  }
  return configured ? configured.replace(/\/+$/, "") : fallbackOrigin.replace(/\/+$/, "");
}

export function resolveCallbackUrl(requestOrigin: string): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  // Prefer requestOrigin during local development when NEXT_PUBLIC_SITE_URL is unset or left as placeholder
  if (
    !configured ||
    configured === "https://yourdomain.com" ||
    requestOrigin.startsWith("http://localhost") ||
    requestOrigin.startsWith("http://127.0.0.1")
  ) {
    return `${requestOrigin.replace(/\/+$/, "")}/api/auth/callback`;
  }
  return `${configured.replace(/\/+$/, "")}/api/auth/callback`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function safeJsonForInlineScript(value: string): string {
  return JSON.stringify(value)
    .replaceAll("<", "\\u003c")
    .replaceAll(">", "\\u003e")
    .replaceAll("&", "\\u0026")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

function sanitizeHttpsUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // Ignore invalid URL
  }
  return "";
}

function renderDocumentShell(title: string, bodyContent: string, inlineScript = ""): string {
  return `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>${escapeHtml(title)}</title>
  <style>
    :root {
      --bg: #080c14;
      --surface: #0d1320;
      --surface-elevated: #11192b;
      --border: rgba(148, 163, 184, 0.14);
      --accent: #38bdf8;
      --accent-hover: #7dd3fc;
      --status: #34d399;
      --danger: #f87171;
      --text: #f8fafc;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background-color: var(--bg);
      background-image:
        radial-gradient(circle at 50% 0%, rgba(56, 189, 248, 0.12), transparent 55%),
        linear-gradient(to right, rgba(56, 189, 248, 0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.03) 1px, transparent 1px);
      background-size: auto, 32px 32px, 32px 32px;
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 460px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 32px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 16px;
      letter-spacing: -0.02em;
      color: var(--text);
      text-decoration: none;
    }
    .brand-badge {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: rgba(56, 189, 248, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--accent);
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 500;
    }
    .pill-success {
      background: rgba(52, 211, 153, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.3);
      color: var(--status);
    }
    .pill-error {
      background: rgba(248, 113, 113, 0.12);
      border: 1px solid rgba(248, 113, 113, 0.3);
      color: var(--danger);
    }
    .dot {
      width: 7px;
      height: 7px;
      border-radius: 9999px;
      background: currentColor;
    }
    .profile {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      background: var(--surface-elevated);
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 22px;
    }
    .avatar {
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      border: 1px solid rgba(56, 189, 248, 0.35);
      object-fit: cover;
      background: #1e293b;
      flex-shrink: 0;
    }
    .profile-name {
      font-size: 15px;
      font-weight: 600;
      color: var(--text);
    }
    .profile-handle {
      font-size: 13px;
      color: var(--accent);
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      margin-top: 2px;
    }
    h1 {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin-bottom: 8px;
    }
    .subtitle {
      font-size: 14px;
      line-height: 1.55;
      color: var(--muted);
      margin-bottom: 22px;
    }
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 12px 18px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: background-color 150ms ease, transform 150ms ease;
    }
    .btn-primary {
      background: var(--accent);
      color: #04101a;
    }
    .btn-primary:hover {
      background: var(--accent-hover);
    }
    .btn-secondary {
      margin-top: 10px;
      background: transparent;
      color: var(--muted);
      border: 1px solid var(--border);
    }
    .btn-secondary:hover {
      color: var(--text);
      border-color: rgba(148, 163, 184, 0.35);
    }
    .troubleshoot {
      margin-top: 22px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
    }
    .troubleshoot-title {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--muted);
      margin-bottom: 10px;
    }
    .troubleshoot ol {
      padding-left: 18px;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.55;
    }
    .troubleshoot li + li {
      margin-top: 6px;
    }
    .error-box {
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(248, 113, 113, 0.08);
      border: 1px solid rgba(248, 113, 113, 0.25);
      color: #fecaca;
      font-size: 13px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      margin-bottom: 20px;
      word-break: break-word;
    }
  </style>
</head>
<body>
  <main class="card">
    ${bodyContent}
  </main>
  ${inlineScript ? `<script>${inlineScript}</script>` : ""}
</body>
</html>`;
}

export function renderAuthHandoffHtml(params: {
  user: GitHubUserProfile;
  accessToken: string;
}): string {
  const { user, accessToken } = params;
  const scheme = siteConfig.brand.protocolScheme;
  const deepLinkUrl = `${scheme}://auth?token=${encodeURIComponent(accessToken)}`;
  const safeAvatar = sanitizeHttpsUrl(user.avatar_url);
  const displayName = user.name?.trim() || user.login;

  const stepsHtml = siteConfig.authGateway.troubleshootingSteps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");

  const body = `
    <div class="brand-row">
      <a class="brand" href="/">
        <span class="brand-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="3"/>
          </svg>
        </span>
        <span>${escapeHtml(siteConfig.brand.name)}</span>
      </a>
      <span class="pill pill-success">
        <span class="dot"></span>
        Connected
      </span>
    </div>

    <h1>${escapeHtml(siteConfig.authGateway.handoffTitle)}</h1>
    <p class="subtitle">${escapeHtml(siteConfig.authGateway.handoffSubtitle)}</p>

    <div class="profile">
      ${
        safeAvatar
          ? `<img class="avatar" src="${escapeHtml(safeAvatar)}" alt="${escapeHtml(user.login)} avatar" />`
          : `<div class="avatar"></div>`
      }
      <div>
        <div class="profile-name">${escapeHtml(displayName)}</div>
        <div class="profile-handle">@${escapeHtml(user.login)}</div>
      </div>
    </div>

    <a id="open-desktop-btn" class="btn btn-primary" href="${escapeHtml(deepLinkUrl)}">
      ${escapeHtml(siteConfig.authGateway.fallbackButtonLabel)}
    </a>
    <a class="btn btn-secondary" href="/">
      ${escapeHtml(siteConfig.authGateway.homeLabel)}
    </a>

    <div class="troubleshoot">
      <div class="troubleshoot-title">${escapeHtml(siteConfig.authGateway.troubleshootingTitle)}</div>
      <ol>${stepsHtml}</ol>
    </div>
  `;

  const inlineScript = `
    (function () {
      var token = ${safeJsonForInlineScript(accessToken)};
      var scheme = ${safeJsonForInlineScript(scheme)};
      var target = scheme + "://auth?token=" + encodeURIComponent(token);
      setTimeout(function () {
        window.location.href = target;
      }, 150);
    })();
  `;

  return renderDocumentShell(
    `${siteConfig.brand.name} — ${siteConfig.authGateway.handoffTitle}`,
    body,
    inlineScript
  );
}

export function renderAuthErrorHtml(errorMessage: string): string {
  const body = `
    <div class="brand-row">
      <a class="brand" href="/">
        <span class="brand-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m7 11 2-2-2-2"/><path d="M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="3"/>
          </svg>
        </span>
        <span>${escapeHtml(siteConfig.brand.name)}</span>
      </a>
      <span class="pill pill-error">
        <span class="dot"></span>
        Auth Error
      </span>
    </div>

    <h1>${escapeHtml(siteConfig.authGateway.errorTitle)}</h1>
    <p class="subtitle">${escapeHtml(siteConfig.authGateway.errorSubtitle)}</p>

    <div class="error-box">${escapeHtml(errorMessage)}</div>

    <a class="btn btn-primary" href="/api/auth/github">
      ${escapeHtml(siteConfig.authGateway.retryLabel)}
    </a>
    <a class="btn btn-secondary" href="/">
      ${escapeHtml(siteConfig.authGateway.homeLabel)}
    </a>
  `;

  return renderDocumentShell(`${siteConfig.brand.name} — Authentication Error`, body);
}

export const AUTH_RESPONSE_HEADERS: Record<string, string> = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate, private",
  Pragma: "no-cache",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
};
