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
    question:
      "We are 3 or 4 developers vibe coding one project—how do we keep everyone synced in one place?",
    answer:
      "Each teammate signs in with GitHub, links their own local project folder to the same Codiwi workspace, and keeps coding in their preferred tool (such as Cursor, OpenAI Codex, Google Antigravity, or VS Code) under their own AI subscription. Codiwi synchronizes compatible saved changes across all 3 or 4 machines in real time so everyone builds against the same live codebase.",
  },
  {
    question:
      "How is Codiwi easier than manual git push and git pull during active vibe coding?",
    answer:
      "GitHub is built for permanent commits, branches, and pull requests—not minute-by-minute live file sharing. Without Codiwi, 3 or 4 teammates have to repeatedly stop coding, create temporary WIP commits, push, and run git pull just to test each other's latest AI edits. Codiwi keeps compatible saved edits synchronized between commits automatically while flagging overlapping edits safely, so you only push clean milestone commits to GitHub.",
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
  {
    question: "Is Codiwi safe to install and use with private codebases?",
    answer:
      "Yes. Codiwi is built around a local-first architecture where your source files stay on authorized team machines instead of a cloud repository database, does not train AI models on your code, isolates .env* secrets and keys locally via .codiwiignore, and handles GitHub authentication through a stateless server-side OAuth gateway. See our Security & Safety page (/security) for installer verification and Windows/macOS beta warning guidance.",
  },
  {
    question: "Who builds Codiwi and has Codiwi raised funding?",
    answer:
      "Codiwi is an independent developer tools startup building real-time local code synchronization across AI coding environments. Codiwi raised $100,000 in pre-seed funding for 10% equity (an implied $1,000,000 post-money valuation) from an angel investor active in both the United States and India. Learn more on the About page (/about).",
  },
];
