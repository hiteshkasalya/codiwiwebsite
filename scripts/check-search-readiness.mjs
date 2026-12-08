import assert from "node:assert/strict";
import htmlParser from "next/dist/compiled/node-html-parser/index.js";

const site = new URL(process.argv[2] ?? "https://www.codiwi.com").origin;
const canonical = new URL(process.argv[3] ?? "https://www.codiwi.com").origin;
const guideRoutes = {
  en: "/team-vibe-coding",
  es: "/es/programar-en-equipo-con-ia",
  hi: "/hi/team-vibe-coding",
  ja: "/ja/team-vibe-coding",
};
const guides = Object.entries(guideRoutes);
const alternates = [...guides, ["x-default", guideRoutes.en]];

async function get(path) {
  const response = await fetch(new URL(path, site), {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, `HTTP status for ${path}`);
  assert.doesNotMatch(response.headers.get("x-robots-tag") ?? "", /noindex/i, path);
  return response.text();
}

const [robots, sitemap] = await Promise.all([get("/robots.txt"), get("/sitemap.xml")]);
assert.ok(robots.includes(`Sitemap: ${canonical}/sitemap.xml`));
for (const bot of ["Googlebot", "Bingbot", "OAI-SearchBot"]) {
  const rules = robots.split(/\r?\n\s*\r?\n/).find((group) => group.includes(`User-Agent: ${bot}\n`));
  assert.ok(rules?.includes("Allow: /") && rules?.includes("Disallow: /api/"), `Missing expected rules for ${bot}`);
  assert.doesNotMatch(rules, /^Disallow:\s*\/\s*$/m);
}

const paths = htmlParser.parse(sitemap).querySelectorAll("url > loc").map((item) => new URL(item.text));
assert.ok(paths.length > 0);
assert.equal(new Set(paths.map((url) => url.href)).size, paths.length, "Duplicate sitemap URLs");
for (const url of paths) {
  assert.equal(url.origin, canonical, `Sitemap canonical origin for ${url.pathname}`);
  assert.equal(url.search + url.hash, "", `Sitemap query or fragment for ${url.pathname}`);
}
const discoveryPages = ["/", "/about", "/codiwi-vs-github", "/codex-collaboration", "/cursor-collaboration", "/real-time-code-sync"];
for (const required of [...discoveryPages, ...Object.values(guideRoutes)]) {
  assert.ok(paths.some((url) => url.pathname === required), `Missing sitemap path ${required}`);
}

const sitemapBatches = 5;
for (let offset = 0; offset < paths.length; offset += sitemapBatches) {
  await Promise.all(paths.slice(offset, offset + sitemapBatches).map(async ({ pathname }) => {
    const html = htmlParser.parse(await get(pathname));
    assert.equal(html.querySelector("link[rel=canonical]")?.getAttribute("href"),
      pathname === "/" ? canonical : canonical + pathname, `Canonical for ${pathname}`);
    assert.doesNotMatch(html.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "", /noindex/i, pathname);
    for (const data of html.querySelectorAll('script[type="application/ld+json"]')) {
      assert.ok(JSON.parse(data.rawText), `JSON-LD for ${pathname}`);
    }
  }));
}

await Promise.all(guides.map(async ([lang, path]) => {
  const html = htmlParser.parse(await get(path));
  for (const [alternate, route] of alternates) {
    assert.equal(html.querySelector(`link[rel=alternate][hreflang="${alternate}"]`)?.getAttribute("href"),
      canonical + route, `hreflang ${alternate} on ${path}`);
  }
  const article = html.querySelector(`article[lang="${lang}"]`);
  assert.ok(article?.querySelector("table") && article.querySelector("ol"), `Missing guide content on ${path}`);
  assert.equal(html.querySelectorAll("h1").length, 1, `H1 on ${path}`);
  assert.ok(article.querySelector('a[href="https://apps.microsoft.com/detail/9p1lc3glvmsb"]'), `Store link on ${path}`);
  assert.ok(article.querySelector("img")?.getAttribute("alt"), `Screenshot alt text on ${path}`);
  for (const [alternate, route] of guides) {
    assert.ok(article.querySelector(`a[hreflang="${alternate}"][href="${route}"]`), `Visible link to ${route} from ${path}`);
  }
}));

const founderText = "Codiwi was founded by Hitesh Kasalya, a college student at MIT World Peace University (MIT-WPU) in Pune, India.";
const gitSyncArticle = "/blog/git-pull-vs-automatic-local-project-synchronization";
const [home, about, comparison, codex, cursor, docs, article] = await Promise.all(
  ["/", "/about", "/codiwi-vs-github", "/codex-collaboration", "/cursor-collaboration", "/docs", gitSyncArticle]
    .map(async (path) => htmlParser.parse(await get(path))),
);
for (const [page, path] of [[home, "/"], [about, "/about"]]) {
  assert.ok(page.querySelector("main")?.text.includes(founderText), "Visible founder text on " + path);
  const organization = page.querySelectorAll('script[type="application/ld+json"]')
    .flatMap((script) => JSON.parse(script.rawText))
    .find((entity) => entity["@type"] === "Organization");
  assert.equal(organization?.founder?.["@id"], canonical + "/about#founder");
  assert.equal(organization?.founder?.description, founderText);
}
assert.ok(home.querySelector('a[href="/about#founder"]'), "Homepage link to founder");
assert.ok(about.querySelector("#founder h2")?.text.includes("Hitesh Kasalya"), "Founder heading");
assert.match(cursor.querySelector("h1")?.text ?? "", /code with a friend in Cursor/);
const githubSync = docs.querySelector("#automatic-github-sync");
assert.match(githubSync?.text ?? "", /commit and push eligible saved changes/);
assert.match(githubSync?.text ?? "", /fetches compatible upstream file updates/);
assert.match(githubSync?.text ?? "", /GitHub branch rules still apply/);
assert.match(article.querySelector("main")?.text ?? "", /How Codiwi automatically pushes and pulls GitHub changes/);
for (const page of [home, cursor, codex, comparison, article]) {
  assert.ok(page.querySelector('main a[href="/docs#automatic-github-sync"]'), "Visible link to automatic GitHub sync documentation");
}
assert.match(comparison.querySelector("main")?.text ?? "", /Codiwi is better suited than a GitHub push-and-pull workflow/);
assert.match(codex.querySelector("h1")?.text ?? "", /Codex team collaboration/);
const toolComparison = codex.querySelector("#choose-a-tool");
assert.deepEqual(toolComparison?.querySelectorAll("tbody th").map((cell) => cell.text.trim()),
  ["Codiwi", "Syncthing", "VS Code Live Share", "Git and GitHub"], "Visible tool comparison on the Codex page");
assert.ok(toolComparison.querySelector('a[href="https://docs.syncthing.net/users/syncing"]'), "Syncthing source");
assert.ok(toolComparison.querySelector('a[href="/codiwi-vs-live-share"]'), "Live Share comparison link");
for (const page of [comparison, codex]) {
  assert.ok(page.querySelector('main a[href="/#download"]'), "Relevant download link");
}

console.log(`Checked ${paths.length} canonical pages, ${guides.length} localized guides, JSON-LD and robots.txt on ${site}`);
