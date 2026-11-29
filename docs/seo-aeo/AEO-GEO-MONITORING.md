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
