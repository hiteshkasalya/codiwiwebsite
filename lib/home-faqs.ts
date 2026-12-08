import { CODIWI_DESCRIPTION, CODIWI_FOUNDER_ANSWER, CODIWI_GITHUB_SYNC_ANSWER } from "@/lib/codiwi-identity";
import type { FaqEntry } from "@/lib/schema";

export const HOME_FAQS: FaqEntry[] = [
  {
    question: "What is Codiwi?",
    answer: CODIWI_DESCRIPTION,
  },
  {
    question: "Who founded Codiwi?",
    answer: CODIWI_FOUNDER_ANSWER,
  },
  {
    question: "Can Codiwi automatically push and pull changes with GitHub?",
    answer: CODIWI_GITHUB_SYNC_ANSWER,
  },
  {
    question: "How does Codiwi connect Cursor, Codex, Antigravity, and VS Code?",
    answer:
      "Every AI coding editor or CLI tool reads and writes standard files inside your local project directory. Codiwi connects authorized team folders at the filesystem level so compatible saved updates propagate across teammates regardless of which coding environment each person uses.",
  },
  {
    question:
      "We are 3 or 4 developers vibe coding one project—how do we keep everyone synced in one place?",
    answer:
      "Start from the same Git commit and assign folders for frontend, backend, auth, and database. Each approved teammate links their local folder to the same Codiwi workspace and works in their own editor. Codiwi syncs compatible saved files. Review the integrated change in a GitHub pull request.",
  },
  {
    question:
      "How is Codiwi easier than manual git push and git pull during active vibe coding?",
    answer:
      "Codiwi syncs compatible saved files between teammates’ local folders so you can test each other’s work between commits. If your team also enables automatic GitHub sync, Codiwi can publish eligible files and fetch compatible upstream updates in the background.",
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
  {
    question: "Is Codiwi safe to install and use with private codebases?",
    answer:
      "Yes. Codiwi is built around a local-first architecture where your source files stay on authorized team machines instead of a cloud repository database, does not train AI models on your code, isolates .env* secrets and keys locally via .codesyncignore, and handles GitHub authentication through a stateless server-side OAuth gateway. Windows is distributed cleanly via the Microsoft Store, and our Security & Safety page (/security) covers macOS installer verification and checksums.",
  },
];
