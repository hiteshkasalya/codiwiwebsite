import { WINDOWS_MICROSOFT_STORE_URL } from "@/lib/desktop-release";

export type FeatureIconKey =
  | "zap"
  | "shield"
  | "git-branch"
  | "github"
  | "cpu"
  | "radio";

export interface NavLink {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon: FeatureIconKey;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  codeSnippet?: string;
}

export interface DownloadArtifact {
  id: "windows" | "macos-arm64" | "macos-x64";
  platform: "windows" | "macos";
  label: string;
  sublabel: string;
  architecture: string;
  extension: string;
  href: string;
  size: string;
  requirements: string;
  checksumLabel: string;
}

export const siteConfig = {
  brand: {
    name: "Codiwi",
    tagline: "Vibe coding, together.",
    shortDescription:
      "Codiwi connects developers using different AI coding environments—like Cursor, Codex, Antigravity, and VS Code—and keeps their authorized local project synchronized.",
    protocolScheme: "codiwi",
    version: "0.1.13",
    releaseDate: "December 2026",
    githubUrl: "https://github.com/hiteshkasalya/codiwiwebsite",
    docsUrl: "/docs",
    releaseNotesUrl: "/docs#changelog",
    supportEmail: "hello@codiwi.app",
    status: {
      label: "All Systems Operational",
      operational: true,
    },
  },

  metadata: {
    title: "Codiwi — Vibe coding, together.",
    description:
      "Build with Cursor, Codex, Antigravity or your preferred coding environment. Codiwi connects your team and keeps compatible changes synchronized across your shared project.",
    keywords: [
      "AI coding collaboration platform",
      "real-time code synchronization",
      "collaborative AI coding",
      "AI development collaboration",
      "developer code synchronization",
      "Codiwi",
    ],
  },

  nav: {
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it Works", href: "/#how-it-works" },
      { label: "Docs", href: "/docs" },
    ] satisfies NavLink[],
    signInLabel: "Sign In",
    signInHref: "/api/auth/github",
    downloadLabel: "Download",
    downloadHref: "/#downloads",
  },

  hero: {
    badges: ["Peer-to-Peer", "End-to-End Encrypted", "Zero Conflicts"] as const,
    headline: "Your code, synchronized across every machine in real time.",
    subheadline:
      "Stop pushing WIP commits just to switch laptops. CodeSync streams file changes directly between your workstations over encrypted peer-to-peer tunnels with sub-20ms latency and deterministic conflict prevention.",
    primaryCtas: {
      windows: {
        label: "Download for Windows",
        meta: "Microsoft Store • Windows 10/11",
        href: WINDOWS_MICROSOFT_STORE_URL,
      },
      macos: {
        label: "Download for macOS",
        meta: ".dmg • Apple Silicon & Intel",
        href: "/downloads/Codiwi-mac-arm64.dmg",
      },
    },
    preview: {
      channel: "e2ee-p2p://workspace/core-api",
      latency: "11ms RTT",
      cipher: "AES-256-GCM",
      leftNode: {
        hostname: "macbook-pro.local",
        os: "macOS 15.2 • arm64",
        branch: "feat/oauth-gateway",
      },
      rightNode: {
        hostname: "dev-rig-win11",
        os: "Windows 11 • x64",
        branch: "feat/oauth-gateway",
      },
      files: [
        {
          path: "src/gateway/oauth.ts",
          delta: "+42 -8",
          status: "Synced in 9ms",
        },
        {
          path: "src/crypto/handshake.rs",
          delta: "+19 -3",
          status: "Synced in 11ms",
        },
        {
          path: "packages/crdt/state.ts",
          delta: "+7 -0",
          status: "Verified SHA-256",
        },
        {
          path: "tests/e2e/deep-link.spec.ts",
          delta: "+28 -2",
          status: "Synced in 14ms",
        },
      ],
    },
  },

  features: {
    eyebrow: "BUILT FOR FLOW",
    title: "Everything you need to code across machines without friction.",
    subtitle:
      "Engineered from the ground up with a native Rust sync daemon, zero cloud storage of your source code, and instant GitHub identity pairing.",
    items: [
      {
        id: "realtime-p2p",
        title: "Sub-20ms Peer-to-Peer Sync",
        description:
          "File system watchers stream binary deltas directly between your devices over QUIC. No polling intervals, no intermediate cloud buckets.",
        badge: "QUIC Transport",
        icon: "zap",
      },
      {
        id: "zero-conflicts",
        title: "Deterministic Conflict Avoidance",
        description:
          "Vector-clock ordering and atomic file-lock leases prevent stale overwrites before they happen, keeping your working tree clean.",
        badge: "CRDT Engine",
        icon: "git-branch",
      },
      {
        id: "e2ee",
        title: "End-to-End Encrypted by Default",
        description:
          "Every delta is encrypted locally using Noise protocol handshakes and AES-256-GCM. Relay nodes only ever see opaque ciphertext.",
        badge: "Zero-Knowledge",
        icon: "shield",
      },
      {
        id: "github-gateway",
        title: "Seamless GitHub Authentication",
        description:
          "One-click OAuth gateway signs into your GitHub identity and hands off directly to the CodeSync desktop app via deep-link.",
        badge: "OAuth 2.0",
        icon: "github",
      },
      {
        id: "native-daemon",
        title: "Native Background Performance",
        description:
          "Built as a lightweight native daemon consuming under 25 MB RAM. Automatically respects .gitignore, node_modules, and build artifacts.",
        badge: "< 25 MB RAM",
        icon: "cpu",
      },
      {
        id: "offline-resilient",
        title: "Automatic Reconnect & Catch-Up",
        description:
          "Close your lid on the train and open your desktop at home. Peers automatically discover each other and reconcile diffs on reconnect.",
        badge: "LAN + WAN",
        icon: "radio",
      },
    ] satisfies FeatureItem[],
  },

  howItWorks: {
    eyebrow: "HOW IT WORKS",
    title: "Up and syncing in under 60 seconds.",
    subtitle:
      "CodeSync uses the same battle-tested browser-to-desktop OAuth handoff pattern popularized by modern developer tools.",
    steps: [
      {
        step: "01",
        title: "Authenticate with GitHub",
        description:
          "Click Sign In in CodeSync Desktop or on the web. GitHub OAuth exchanges your session securely on the server and returns an encrypted handoff token.",
        codeSnippet: "GET /api/auth/github -> /api/auth/callback",
      },
      {
        step: "02",
        title: "Deep-Link Desktop Handoff",
        description:
          "The Cloud Auth Gateway automatically invokes codesync://auth?token=... to unlock your desktop client without copy-pasting API keys.",
        codeSnippet: "codesync://auth?token=gho_••••••••••••",
      },
      {
        step: "03",
        title: "Select Folders & Sync Live",
        description:
          "Pick any repository on Windows or macOS. Edits, renames, and git index states replicate instantaneously across your paired machines.",
        codeSnippet: "watching ~/projects/app • 0 conflicts",
      },
    ] satisfies HowItWorksStep[],
  },

  downloads: {
    eyebrow: "DOWNLOAD CODIWI",
    title: "Native builds for Windows and macOS.",
    subtitle:
      "Official Microsoft Store release for Windows and native macOS packages with built-in codiwi:// deep-link protocol handlers.",
    artifacts: [
      {
        id: "windows",
        platform: "windows",
        label: "Windows (Microsoft Store)",
        sublabel: "Official Microsoft Store release",
        architecture: "Windows 10 / 11 (64-bit)",
        extension: "Store",
        href: WINDOWS_MICROSOFT_STORE_URL,
        size: "Microsoft Store",
        requirements: "Windows 10 (1903+) or Windows 11 • 64-bit",
        checksumLabel: "Signed via Microsoft Store",
      },
      {
        id: "macos-arm64",
        platform: "macos",
        label: "macOS (Apple Silicon)",
        sublabel: "Optimized for M1, M2, M3 & M4",
        architecture: "Apple Silicon (arm64)",
        extension: ".dmg",
        href: "/downloads/Codiwi-mac-arm64.dmg",
        size: "93.5 MB",
        requirements: "macOS 12 Monterey or newer",
        checksumLabel: "Unsigned desktop build",
      },
      {
        id: "macos-x64",
        platform: "macos",
        label: "macOS (Intel Only)",
        sublabel: "Dedicated x86_64 disk image",
        architecture: "Intel x86_64",
        extension: ".dmg",
        href: "/downloads/Codiwi-mac-x64.dmg",
        size: "97.2 MB",
        requirements: "macOS 12 Monterey or newer (Intel)",
        checksumLabel: "Unsigned desktop build",
      },
    ] satisfies DownloadArtifact[],
  },

  authGateway: {
    scopes: "read:user user:email repo",
    handoffTitle: "Authentication Successful",
    handoffSubtitle: "Redirecting your session back to Codiwi Desktop...",
    fallbackButtonLabel: "Open Codiwi Desktop",
    troubleshootingTitle: "Desktop app didn't open automatically?",
    troubleshootingSteps: [
      "Check the top of your browser window for a protocol prompt and click \"Open Codiwi\".",
      "Ensure pop-up or external protocol blockers are disabled for this domain.",
      "Verify that Codiwi Desktop is installed on this machine (Microsoft Store on Windows or macOS .dmg).",
      "Click the \"Open Codiwi Desktop\" button above to trigger the handoff manually.",
    ],
    errorTitle: "GitHub Authentication Failed",
    errorSubtitle:
      "We could not complete the OAuth handshake with GitHub. No session token was issued.",
    retryLabel: "Try Signing In Again",
    homeLabel: "Back to Codiwi",
  },

  footer: {
    blurb:
      "Zero-friction, end-to-end encrypted real-time code synchronization for modern engineering teams.",
    legalLinks: [
      { label: "Documentation", href: "/docs" },
      { label: "Release Notes", href: "/docs#changelog" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/docs#terms" },
    ],
    copyright: `© ${new Date().getFullYear()} CodeSync. Built for developers.`,
  },
} as const;

export type SiteConfig = typeof siteConfig;
