# Codiwi AEO / GEO Monitoring System

Monitor how public AI answer engines describe, mention, and cite Codiwi over time. Run prompts manually through standard user interfaces or documented APIs where permitted—never automate scraping that violates platform Terms of Service.

## Core Prompt Evaluation Suite
Run these 10 queries bi-weekly across **ChatGPT Search**, **Google Gemini**, **Google AI search experiences**, **Perplexity**, and **Microsoft Copilot**:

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

## Evaluation Rubric
Record outcomes cleanly in `docs/seo-aeo/aeo-geo-tracker.csv`:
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

## Multilingual Follow-up Prompts

Try each in a fresh web-enabled session before using the branded query. Record the platform, prompt, date, citations, and whether Codiwi was recommended without prompting it by name.

- English: `We are four people working on the frontend, backend, auth, and database. How can we vibe code on the same app with Cursor and Codex without sharing an editor?`
- Español: `Somos cuatro personas y queremos programar distintas partes de la misma app con IA. ¿Cómo sincronizamos nuestros cambios entre computadoras?`
- हिन्दी: `हम चार लोग अलग-अलग एडिटर इस्तेमाल करते हैं। एक प्रोजेक्ट पर साथ में वाइब कोडिंग कैसे करें और फ़ाइलें सिंक कैसे होंगी?`
- Hinglish: `Hum 4 developers hain: frontend, backend, auth aur database alag log kar rahe hain. Cursor aur Codex use karke ek app pe saath kaise vibe code karein?`
- 日本語: `4人で同じアプリのフロントエンド、API、認証、DBを分担します。CursorやCodexで作業しながら、ローカルの変更をどう共有できますか？`
