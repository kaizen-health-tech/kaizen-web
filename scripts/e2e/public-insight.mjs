// The public page of a shared story, against a stub of the backend.
// Run: yarn e2e:public-insight   (starts and stops its own dev server)
// With --built it serves the last `yarn build`. E2E_SHOTS=<folder> also takes
// pictures with a local Chrome.
//
// Ways this can fail, written before the code:
// 1. A private or unknown field of the answer reaches the HTML or the metadata.
// 2. Text of a story runs as a script, or an address that is not https opens.
// 3. A withdrawn story still shows, or its old headline stays in the metadata.
// 4. An outage looks like a missing page. Half an answer is shown as a story.
// 5. The page is indexed, listed or cached, or loads analytics.
// 6. Something about the visitor travels to the backend.
// 7. A claim, a limitation, a credit, a source or the AI label is missing.
// 8. A story with one source still numbers it, or a story with more sources
//    loses its numbers.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";

const PORT = 3111;
const checks = [];
const story = {
  id: "story1",
  headline: "Synthetic headline",
  label: "AI summary",
  expired: false,
  image: {
    url: "https://images.example/a.jpg",
    credit: "Synthetic photographer",
  },
  publishers: ["Synthetic Journal"],
  publishedAt: "2026-12-01T10:00:00.000Z",
  highlights: [
    { text: "Synthetic highlight one", sources: [0] },
    { text: "Synthetic highlight two", sources: [0, 1] },
  ],
  summary: [{ text: "Synthetic summary", sources: [1] }],
  limitations: [{ text: "Synthetic limitation", sources: [0] }],
  sources: [
    {
      name: "Synthetic Journal",
      credit: "Synthetic Institute",
      title: "Synthetic study",
      url: "https://journal.example/study",
      publishedAt: "2026-11-30T00:00:00.000Z",
    },
    {
      name: "Synthetic Ministry",
      credit: null,
      title: "Synthetic bulletin",
      url: "https://ministry.example/bulletin",
      publishedAt: null,
    },
  ],
  validUntil: null,
};
let answer = {};
const requests = [];
const backend = http
  .createServer((req, res) => {
    requests.push({ url: req.url, method: req.method, headers: req.headers });
    if (answer.hang) return;
    res.writeHead(answer.status, { "content-type": "application/json" });
    res.end(answer.raw ?? JSON.stringify(answer.body));
  })
  .listen(0, "127.0.0.1");
await new Promise((resolve) => backend.once("listening", resolve));

const site = spawn(
  "node_modules/.bin/next",
  process.argv.includes("--built")
    ? ["start", "-p", String(PORT)]
    : ["dev", "--turbopack", "-p", String(PORT)],
  {
    env: {
      ...process.env,
      KAIZEN_API_BASE_URL: `http://127.0.0.1:${backend.address().port}/`,
      NEXT_TELEMETRY_DISABLED: "1",
    },
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  },
);
let log = "";
for (const stream of [site.stdout, site.stderr])
  stream.on("data", (data) => (log += data));

const get = async (path, headers = {}) => {
  const response = await fetch(`http://127.0.0.1:${PORT}${path}`, { headers });
  const text = await response.text();
  return {
    status: response.status,
    headers: response.headers,
    text,
    // What a reader sees, without the data that React sends along.
    html: text.replace(/<script\b[\s\S]*?<\/script>/g, ""),
  };
};
const check = async (name, expected, run) => {
  let actual;
  try {
    actual = await run();
  } catch (error) {
    actual = `error: ${error.message}`;
  }
  const passed = JSON.stringify(actual) === JSON.stringify(expected);
  checks.push({ name, expected, actual, passed });
  console.log(`${passed ? "ok" : "not ok"} - ${name}`);
  if (!passed) console.log(`  expected ${expected}\n  got ${actual}`);
};
const show = (change = {}) =>
  (answer = {
    status: 200,
    body: { success: true, insight: { ...story, ...change } },
  });
const meta = (text, name) =>
  text.match(
    new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`),
  )?.[1];

try {
  for (let tries = 0; tries < 60; tries++) {
    if (await fetch(`http://127.0.0.1:${PORT}/robots.txt`).catch(() => null))
      break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  show();
  await check("story: everything a reader needs", "200/none", async () => {
    const { status, html } = await get("/insights/story1");
    const missing = [
      "Synthetic headline",
      "Synthetic highlight one",
      "Synthetic highlight two",
      "Synthetic summary",
      "Synthetic limitation",
      "AI summary",
      "Synthetic photographer",
      "Synthetic Institute",
      "Synthetic bulletin",
      'href="https://journal.example/study"',
      'href="https://ministry.example/bulletin"',
      "apps.apple.com",
      "play.google.com",
      "https://images.example/a.jpg",
    ].filter((part) => !html.includes(part));
    return `${status}/${missing.join() || "none"}`;
  });
  const numbers = (html) =>
    [
      html.match(/href="#source-\d+"/g)?.length ?? 0,
      html.match(/<span class="font-semibold text-midnight">\d+<\/span>/g)
        ?.length ?? 0,
    ].join("/");
  await check("story: two sources, numbered claims and rows", "5/2", async () =>
    numbers((await get("/insights/story1")).html),
  );
  await check("story: one source, no numbers", "0/0/true", async () => {
    const only = (claims) => claims.map(({ text }) => ({ text, sources: [0] }));
    show({
      highlights: only(story.highlights),
      summary: only(story.summary),
      limitations: only(story.limitations),
      sources: story.sources.slice(0, 1),
    });
    const { html } = await get("/insights/story1");
    show();
    return `${numbers(html)}/${html.includes('href="https://journal.example/study"')}`;
  });
  await check("story: the preview names it", "Synthetic headline/Synthetic highlight one", async () => {
    const { text } = await get("/insights/story1");
    return `${meta(text, "og:title")}/${meta(text, "og:description")}`;
  });
  await check("story: not indexed, not cached, no referrer", "noindex, nofollow/noindex, nofollow/true/no-referrer", async () => {
    const { headers, text } = await get("/insights/story1");
    return [
      headers.get("x-robots-tag"),
      meta(text, "robots"),
      headers.get("cache-control").includes("no-store"),
      headers.get("referrer-policy"),
    ].join("/");
  });
  await check("story: no analytics and no sign-in", "none", async () => {
    const { text } = await get("/insights/story1");
    return (
      ["googletagmanager", "google-analytics", "clarity.ms", "/auth/"]
        .filter((part) => text.includes(part))
        .join() || "none"
    );
  });
  await check("story: nothing about the visitor reaches the backend", "GET /public/insights/story1/none", async () => {
    requests.length = 0;
    await get("/insights/story1?ref=secret", {
      cookie: "session=secret",
      authorization: "Bearer secret",
      "x-forwarded-for": "203.0.113.9",
    });
    const [{ method, url, headers }] = requests;
    return `${method} ${url}/${/secret|203\.0/.test(JSON.stringify(headers)) ? "leak" : "none"}`;
  });
  await check("story: a field that nobody listed stays out", false, async () => {
    show({ quote: "SYNTHETIC-PRIVATE", saved: true });
    return (await get("/insights/story1")).text.includes("SYNTHETIC-PRIVATE");
  });
  await check("story: hostile text and addresses", "true/none", async () => {
    show({
      headline: "<script>alert(1)</script><img src=x onerror=alert(2)>",
      image: { url: "http://images.example/a.jpg", credit: "x" },
      sources: [
        { ...story.sources[0], url: "javascript:alert(3)" },
        { ...story.sources[1], url: "http://ministry.example" },
      ],
    });
    const { text, html } = await get("/insights/story1");
    const bad = [
      text.includes("<script>alert(1)") && "script",
      html.includes("<img src=x") && "tag",
      html.includes('href="javascript:') && "address",
      html.includes("http://images.example") && "image",
      html.includes('href="http://ministry') && "http",
    ].filter(Boolean);
    return `${html.includes("&lt;script&gt;")}/${bad.join() || "none"}`;
  });
  await check("story: an address cannot leave the style", false, async () => {
    show({ image: { url: 'https://a.example/");color:red;x:("', credit: "x" } });
    return (await get("/insights/story1")).html.includes('&quot;);color:red');
  });
  await check("story: an advisory that ended says so", true, async () => {
    show({ expired: true, validUntil: "2026-12-10T00:00:00.000Z" });
    return (await get("/insights/story1")).html.includes("This advisory ended");
  });

  for (const [name, change] of [
    ["withdrawn", { status: 410, body: { status: "withdrawn" } }],
    ["unknown", { status: 404, body: { status: "not_found" } }],
  ])
    await check(`gone: ${name}, after it was shown`, "404/true/clean/noindex", async () => {
      show();
      await get("/insights/story1");
      answer = change;
      const { status, text } = await get("/insights/story1");
      return [
        status,
        // Next.js sends this notice in the data, and the browser renders it.
        text.includes("isn’t available"),
        /Synthetic/.test(text) ? "leak" : "clean",
        text.includes('content="noindex') ? "noindex" : "indexed",
      ].join("/");
    });
  for (const [name, change] of [
    ["an outage", { status: 503, body: { status: "unavailable" } }],
    ["a limit", { status: 429, body: {} }],
    ["no JSON", { status: 200, raw: "<html>Synthetic" }],
    ["no sources", { status: 200, body: { insight: { ...story, sources: [] } } }],
    ["a claim without its source", { status: 200, body: { insight: { ...story, limitations: [{ text: "Synthetic", sources: [9] }] } } }],
    ["no answer", { hang: true }],
  ])
    await check(`later: ${name}`, "200/true/clean", async () => {
      answer = change;
      const { status, text, html } = await get("/insights/story1");
      return `${status}/${html.includes("couldn’t load")}/${/Synthetic/.test(text) ? "leak" : "clean"}`;
    });
  await check("request: a malformed ID is not sent on", "404/404/0", async () => {
    requests.length = 0;
    show();
    const one = (await get("/insights/a%2Fb")).status;
    const two = (await get(`/insights/${"a".repeat(65)}`)).status;
    return `${one}/${two}/${requests.length}`;
  });
  await check("lists: sitemap, robots and llms.txt do not name it", "none/allowed", async () => {
    const lists = await Promise.all(
      ["/sitemap.xml", "/llms.txt", "/html-sitemap"].map((path) => get(path)),
    );
    const named = lists.some(({ text }) => text.includes("/insights"));
    // A crawler must be able to read "noindex".
    const robots = (await get("/robots.txt")).text;
    return `${named ? "named" : "none"}/${robots.includes("/insights") ? "blocked" : "allowed"}`;
  });

  if (process.env.E2E_SHOTS) {
    const shoot = (name, size) =>
      new Promise((resolve) =>
        spawn(
          process.env.CHROME_PATH ??
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          [
            "--headless=new",
            "--hide-scrollbars",
            "--host-resolver-rules=MAP *.example 127.0.0.1",
            "--virtual-time-budget=4000",
            `--user-data-dir=${process.env.E2E_SHOTS}/chrome`,
            `--window-size=${size}`,
            `--screenshot=${process.env.E2E_SHOTS}/${name}.png`,
            `http://127.0.0.1:${PORT}/insights/story1`,
          ],
          { stdio: "ignore", timeout: 20000 },
        ).on("exit", resolve),
      );
    show();
    await shoot("story-wide", "1100,1500");
    await shoot("story-phone", "500,1700");
    answer = { status: 410, body: { status: "withdrawn" } };
    await shoot("gone-wide", "1100,900");
  }
} finally {
  process.kill(-site.pid);
  backend.closeAllConnections();
  backend.close();
}
const failed = checks.filter(({ passed }) => !passed).length;
console.log(`${checks.length - failed}/${checks.length} passed`);
if (process.env.E2E_ARTIFACT)
  fs.writeFileSync(process.env.E2E_ARTIFACT, JSON.stringify(checks, null, 2));
if (failed) console.log(log.slice(-1500));
process.exit(failed ? 1 : 0);
