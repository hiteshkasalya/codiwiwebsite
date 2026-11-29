import type { FaqEntry } from "@/lib/schema";

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer:
      "Codiwi is a real-time collaboration and code synchronization layer for software development teams using different AI coding environments—such as Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code. It connects authorized developers' local project folders so compatible saved code changes stay synchronized without replacing Git or GitHub.",
  },
  {
    question: "How does Codiwi connect Cursor, Codex, Antigravity, and VS Code?",
    answer:
      "Every AI coding editor or CLI tool reads and writes standard files inside your local project directory. Codiwi connects authorized team folders at the filesystem level so compatible saved updates propagate across teammates regardless of which coding environment each person uses.",
  },
  {
    question: "What is Codiwi not?",
    answer:
      "Codiwi is not an AI coding model, not another code editor or IDE, not a replacement for GitHub, and not a generic project management tool. It focuses strictly on synchronizing compatible local project changes between teammates.",
  },
  {
    question: "Does Codiwi replace Git or GitHub?",
    answer:
      "No. Git and GitHub remain your permanent version control system for commits, branches, pull requests, and reviews. Codiwi keeps local working folders aligned between commits without creating noisy WIP commits or requiring repeated manual git pull commands.",
  },
  {
    question: "How does Codiwi handle overlapping file edits and conflicts?",
    answer:
      "When two teammates modify overlapping sections in the same file before syncing, Codiwi detects the overlap and protects local work rather than silently overwriting files or applying speculative merges.",
  },
  {
    question: "How does GitHub sign-in work?",
    answer:
      "Codiwi includes a stateless GitHub OAuth 2.0 gateway (/api/auth/github and /api/auth/callback) that verifies identity server-side and returns an authenticated session to the desktop client via deep-link handoff without indexing auth routes.",
  },
];
