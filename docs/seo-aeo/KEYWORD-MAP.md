# Codiwi Keyword Architecture & Anti-Cannibalization Map

*Note: Search-volume estimates are intentionally omitted until validated in Google Search Console, Bing Webmaster Tools, or a dedicated keyword research tool after launch.*

## Page-to-Keyword Mapping (1 Primary Intent per URL)

| Target URL | Primary Keyword Cluster | Secondary Keywords | Long-Tail Questions Addressed |
| :--- | :--- | :--- | :--- |
| `/` | Collaborative AI coding / Vibe coding together | Different AI tools one project; AI coding team workflow | How can a team vibe code together? What is Codiwi? |
| `/ai-coding-collaboration` | AI coding collaboration platform | AI development collaboration; AI coding team collaboration | How do developers collaborate using different AI coding tools? Can different AI coding environments work on one project? |
| `/real-time-code-sync` | Real-time code synchronization | Developer code synchronization; real-time local code synchronization; sync code between developers | How do I share local code changes automatically? How does Codiwi synchronize local project folders? |
| `/cursor-collaboration` | Cursor team collaboration | Collaborate using Cursor; shared coding workspace for Cursor | How can multiple developers use Cursor on the same project? |
| `/codex-collaboration` | OpenAI Codex team collaboration | Collaborate using Cursor and Codex; sync code between Codex and editors | How can I synchronize code between Cursor and Codex? |
| `/use-cases` | Parallel software development | Multiple developers working on the same project; AI-powered development workflow | How can frontend and backend developers work simultaneously? |
| `/docs` | Codiwi documentation & GitHub gateway | .codiwiignore setup; conflict detection; desktop setup | Does Codiwi replace GitHub? How does Codiwi handle overlapping file changes? |
| `/blog` & `/blog/[slug]` | Top-of-funnel developer education | Git pull vs automatic sync; prevent merge conflicts; vibe coding workflows | Each of the 10 articles targets a distinct informational query without duplicating commercial landing page keywords. |

## Internal Linking Structure
- Every blog article links back to its closest product/guide hub (`/ai-coding-collaboration`, `/real-time-code-sync`, `/cursor-collaboration`, `/codex-collaboration`, `/use-cases`, `/docs`).
- Every subpage preserves breadcrumbs (`BreadcrumbList` schema + visible trail) back to `/`.
- Footer links connect `/` cleanly to every core public route without altering the homepage visual layout.
