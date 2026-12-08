# Codiwi Keyword Architecture & Anti-Cannibalization Map

Prioritize by fit with the workflow and by impressions, clicks, and download outcomes in Search Console and site analytics. Use Keyword Planner for Google-wide demand estimates. Autocomplete and developer forums help validate wording.

## Page-to-Keyword Mapping (1 Primary Intent per URL)

| Target URL | Primary Keyword Cluster | Secondary Keywords | Long-Tail Questions Addressed |
| :--- | :--- | :--- | :--- |
| `/` | Codiwi and real-time code collaboration | Codiwi app, Codiwi download, saved local files across editors | What is Codiwi? Where do I get it? |
| `/about#founder` | Codiwi founder | Hitesh Kasalya, MIT-WPU student | Who founded Codiwi? |
| `/ai-coding-collaboration` | AI coding collaboration platform | AI development collaboration; AI coding team collaboration | How do developers collaborate using different AI coding tools? Can different AI coding environments work on one project? |
| `/real-time-code-sync` | Real-time code synchronization | Developer code synchronization; real-time local code synchronization; sync code between developers | How do I share local code changes automatically? How does Codiwi synchronize local project folders? |
| `/cursor-collaboration` | Cursor team collaboration | Collaborate using Cursor; shared coding workspace for Cursor | How can multiple developers use Cursor on the same project? |
| `/codex-collaboration` | Codex team collaboration | Collaborate using Cursor and Codex; sync code between Codex and editors | How can my team use Codex and Cursor on the same project without constant Git push and pull? |
| `/use-cases` | Parallel software development | Multiple developers working on the same project; AI-powered development workflow | How can frontend and backend developers work simultaneously? |
| `/team-vibe-coding` | Four-person AI coding workflow | Vibe code on different parts of one project; divide folder ownership | How can our team of four vibe code together? |
| `/es/programar-en-equipo-con-ia` | Programar en equipo con IA | Sincronizar archivos de código entre computadoras | ¿Cómo pueden cuatro personas programar juntas con IA? |
| `/hi/team-vibe-coding` | टीम में वाइब कोडिंग | चार डेवलपर, अलग एडिटर, एक प्रोजेक्ट | चार लोग एक ही प्रोजेक्ट पर साथ में वाइब कोडिंग कैसे करें? |
| `/ja/team-vibe-coding` | チームでバイブコーディング | AIコーディング、ローカルファイル同期 | 4人で同じプロジェクトをどう分担する？ |
| `/codiwi-vs-github` | Codiwi vs GitHub for live coding | Share unfinished code, sync saved changes across local folders | Is Codiwi better than a GitHub push-and-pull workflow during active coding? |
| `/docs` | Codiwi documentation & GitHub gateway | .codesyncignore setup; conflict detection; desktop setup | Does Codiwi replace GitHub? How does Codiwi handle overlapping file changes? |
| `/blog` & `/blog/[slug]` | Top-of-funnel developer education | Git pull vs automatic sync; prevent merge conflicts; vibe coding workflows | Each of the 10 articles targets a distinct informational query without duplicating commercial landing page keywords. |

## Internal Linking Structure
- Every blog article links back to its closest product/guide hub (`/ai-coding-collaboration`, `/real-time-code-sync`, `/cursor-collaboration`, `/codex-collaboration`, `/use-cases`, `/docs`).
- Every subpage preserves breadcrumbs (`BreadcrumbList` schema + visible trail) back to `/`.
- Footer links connect `/` cleanly to every core public route without altering the homepage visual layout.
