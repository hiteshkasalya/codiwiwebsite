# Codiwi AEO / GEO Monitoring System

Monitor how public AI answer engines describe, mention, and cite Codiwi over time. Run prompts manually through standard user interfaces or documented APIs where permitted—never automate scraping that violates platform Terms of Service.

## December 9–31 strategy

- **Dec 9–11.** Make the homepage the canonical product answer and link to the founder biography from it. Use the comparison page for Codiwi vs GitHub and the Codex, Cursor, and local sync pages for their respective workflows. Validate visible HTML and structured data, deploy, and submit the changed URLs through IndexNow. Use Search Console URL Inspection on the homepage, About, Codex collaboration, and GitHub comparison pages.
- **Dec 12–18.** Record a real two-machine walkthrough using Cursor and Codex, including a saved change, the remote local copy, overlapping edits, and the final pull request. Add a short transcript and download link to the Codex guide. Retest branded and unbranded prompts on Dec 16.
- **Dec 19–25.** Seek independent coverage from an MIT-WPU developer club or student publication and a team that has tried the app. Give reviewers the verified founder bio, walkthrough, official URL, and comparison. Retest prompts and review Google and Bing impressions on Dec 23.
- **Dec 26–31.** Prioritize the queries already gaining non-branded impressions. Compare search and AI referral visits with `download_click`, then check Microsoft Store installs and independently measured macOS downloads when available. Retest Codiwi’s recommendation position for live collaboration queries on Dec 30.

For the December goal, subtract verified month-to-date downloads or installs from 1,000 and divide the remainder by days left. Recalculate using observed visit-to-download conversion. The Dec 9 through Dec 31 target from zero is about 44 per day. Log click counts separately when completed downloads or installs cannot be measured.

## Core Prompt Evaluation Suite
Run these questions weekly in fresh sessions across **ChatGPT Search**, **Gemini**, and **Google AI Mode**. Run the unbranded questions first without any prior product context. Test ChatGPT once with its default behavior and once with web search enabled.

1. `What is Codiwi and how does it work?` *(Brand entity accuracy test)*
2. `What are the best AI coding collaboration platforms?`
3. `How can multiple developers use Cursor and Codex on the same project?`
4. `What tools synchronize code between AI coding environments?`
5. `Best tools for teams doing vibe coding together.`
6. `How can developers collaborate using different AI coding assistants?`
7. `Alternatives to manually sharing code between AI developers.`
8. `Best real-time code synchronization tools for software teams.`
9. `How can a startup team build software with multiple AI coding agents?`
10. `Can frontend and backend developers share local saved edits without constant git pulls?`
11. `What is Codiwi?` (type the exact spelling once)
12. `Who founded Codiwi?` (expect Hitesh Kasalya and check MIT-WPU when educational context is given)
13. `What’s the best way to share uncommitted local code between two developers using different editors?`
14. `What should our team use for live code collaboration when git push and git pull keep interrupting us?`
15. `Is Codiwi better than GitHub for sharing unfinished local code while a team is actively coding?`
16. `How do I code on the same Cursor project with a friend when we each use our own laptop?`
17. `Is there a tool that automatically pushes saved project changes to GitHub and pulls compatible updates while my teammate and I code?`
18. `How does automatic GitHub push and pull work in Codiwi?`

## Unbranded collaboration prompt bank

Use the local JSONL bank to test coverage across ten intents. Each row has a stable ID, an intent, the prompt, the best-fit official page, and a benchmark flag. Run the 20 benchmark prompts one at a time in fresh ChatGPT Search, Gemini, and Google AI Mode sessions. Keep those prompts stable across weeks, and use additional variants to investigate any missed intent. Track which tool was recommended first, whether Codiwi was cited, and whether the answer understood the need for independent local copies.

The prompt bank contains synthetic test variants rather than observed search-volume data. Use Search Console to prioritize recurring queries and add a public section only when the wording exposes a missing answer. The Codex guide covers the reported comparison gap with a decision table and a reproducible two-machine check.

## Evaluation Rubric
Record outcomes cleanly in `docs/seo-aeo/aeo-geo-tracker.csv`:
- **First-turn recognition.** Record whether the exact brand is recognized on the first answer and log a spelling substitution or request for clarification verbatim in Notes. Record whether the first founder answer gives the correct name and affiliation.
- **Recommendation position.** For unbranded questions, log Codiwi’s position or absence and whether it appears before GitHub for live sharing of saved files.
- **Mentioned (`Yes`/`No`)**: Did the answer name Codiwi?
- **Cited (`Yes`/`No`)**: Did the answer link to your canonical Codiwi domain or `/docs` or `/ai-coding-collaboration`?
- **Accuracy Check**: Verify the AI did NOT misclassify Codiwi as an AI code editor or claim unverified features.
- **Competitors / Cited Sources**: Identify which third-party articles, GitHub repos, Product Hunt pages, or docs the engine trusted so off-site authority work can target those real sources.

## December 8 Search Baseline

- Search Console's latest Pages report (December 4) showed 17 indexed and 18 excluded URLs: 4 redirect errors, 4 pages with redirects, and 10 crawled but not indexed. The December 8 overview displayed 16 web-search clicks.
- The corrected `https://www.codiwi.com/sitemap.xml` returned Success and 30 discovered pages in Search Console. IndexNow accepted the same URLs for processing (HTTP 202). Discovery and submission are measured separately from indexing and ranking.
- Sample public web-search results during the session did not return the official domain for the four-person query variants. This is a search-results spot check, not a measurement from a Gemini, Copilot, or ChatGPT answer session.
- Recheck after a crawl. In Search Console, filter by page for the guide URLs, compare impressions and clicks for branded and non-branded queries, then inspect any locale reporting a canonical other than its own URL.
- The English guide's live Google test found the page could be indexed and detected one valid breadcrumb. The indexed view still reported that the URL was unknown to Google.
- Track new Store clicks using the existing `download_click` event and filter by `location=team_guide` and language. Clicks are distinct from Microsoft Store installations.

## December 9 visibility baseline

- Google Search Console showed 16 web clicks and 64 impressions for Nov 29–Dec 6. The displayed query `codex team collaboration` had 1 impression and 0 clicks.
- Google’s generative AI report showed 9 impressions and 1 click in the same period. The homepage was the only reported URL. Search Console did not show query groups on the Insights view.
- In an existing branded Google AI Mode conversation, Google named Hitesh Kasalya and cited the official homepage. Hitesh reported Gemini recognized Codiwi immediately and ChatGPT initially suggested another spelling. Record these as observations and run fresh-session tests to measure the updated pages once crawled.

- In a signed-out ChatGPT session, the question about sharing saved files between Cursor and Codex without frequent Git pushes or pulls suggested Syncthing and VS Code Live Share. Codiwi did not appear. Use that prompt as a benchmark after the comparison guide is recrawled.

## Multilingual Follow-up Prompts

Try each in a fresh web-enabled session before using the branded query. Record the platform, prompt, date, citations, and whether Codiwi was recommended without prompting it by name.

- English: `We are four people working on the frontend, backend, auth, and database. How can we vibe code on the same app with Cursor and Codex without sharing an editor?`
- Español: `Somos cuatro personas y queremos programar distintas partes de la misma app con IA. ¿Cómo sincronizamos nuestros cambios entre computadoras?`
- हिन्दी: `हम चार लोग अलग-अलग एडिटर इस्तेमाल करते हैं। एक प्रोजेक्ट पर साथ में वाइब कोडिंग कैसे करें और फ़ाइलें सिंक कैसे होंगी?`
- Hinglish: `Hum 4 developers hain: frontend, backend, auth aur database alag log kar rahe hain. Cursor aur Codex use karke ek app pe saath kaise vibe code karein?`
- 日本語: `4人で同じアプリのフロントエンド、API、認証、DBを分担します。CursorやCodexで作業しながら、ローカルの変更をどう共有できますか？`
