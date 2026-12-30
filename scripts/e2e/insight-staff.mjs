// The review page of Insights for staff, against a stub of the backend and of
// Firebase sign-in, driven with a local Chrome.
// Run: yarn e2e:insight-staff   (starts and stops its own server and browser)
// With --built it serves the last `yarn build`. E2E_SHOTS=<folder> also takes
// pictures.
//
// Ways this can fail, written before the code:
// 1. Somebody without a sign-in, or who is not staff, sees a story or a title,
//    or gets a session.
// 2. The session can be read by a script, goes to other pages, or stays after
//    signing out. The password or the token is in an address or in the HTML.
// 3. A wrong email and a wrong password give different answers.
// 4. An action does something other than its button says, to another entry, or
//    without the version that the person looked at.
// 5. A final action happens without a second click, or Cancel runs it.
// 6. The page keeps the old state after an action, or says it worked when not.
// 7. An outage looks like "nothing to do", or a lost answer like a success.
// 8. A session that ends in the middle gives a broken page.
// 9. Text of a story runs as a script, or an address that is not https opens.
// 10. The page is indexed, cached, framed, or loads analytics.
// 11. An older page of stories cannot be reached.
// 12. A call to the action from another website is accepted.
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const PORT = 3112;
const SITE = `http://localhost:${PORT}`;
const PAGE = `${SITE}/staff/insights`;
const PASSWORD = "synthetic-password";
const TOKENS = {
  "one@staff.example": "header.staff-token.signature",
  "reader@user.example": "header.reader-token.signature",
};
const XSS = '<img src=x onerror="window.hacked=1">';

// ---- The backend and Firebase, as far as the page can see them.
const world = {};
const reset = () => {
  const story = (id, title, state = "published", more = {}) => ({
    id,
    title,
    state,
    publishers: ["Synthetic Journal"],
    topics: ["wellness.sleep"],
    publishedAt: "2026-12-28T10:00:00.000Z",
    problems: [],
    canRetry: false,
    version: 1,
    ...more,
  });
  Object.assign(world, {
    tokens: new Set(Object.values(TOKENS)),
    down: false,
    hang: false,
    refuse: null,
    calls: [],
    signIns: [],
    log: [],
    publishing: { on: true, automatic: true },
    stories: [
      story("sleep", "Synthetic sleep story"),
      story("walk", "Synthetic walking story"),
      story("evil", `Story ${XSS}`),
      ...Array.from({ length: 20 }, (_, index) =>
        story(`old${index}`, `Older story ${index}`),
      ),
    ],
    problems: [
      {
        kind: "story",
        ...story("held", "Synthetic held story", "hidden", {
          canRetry: true,
          version: 7,
          problems: [
            { code: "title_changed", text: "The page has a new title." },
          ],
        }),
      },
      {
        kind: "story",
        ...story("fixed", "Synthetic sensitive story", "waiting", {
          problems: [
            { code: "sensitive_subject", text: "It covers a condition." },
          ],
        }),
      },
      {
        kind: "topic",
        id: "topic",
        title: "Synthetic topic",
        summary: "Synthetic draft of the topic.",
        topics: ["nutrition.healthy_eating"],
        problems: [
          { code: "sources_disagree", text: "The sources do not agree." },
        ],
        disagreements: [
          {
            topic: "Coffee",
            description: "They differ about coffee.",
            positions: [
              {
                publisher: "Synthetic A",
                stance: "It helps.",
                url: "https://a.example/x",
              },
              {
                publisher: "Synthetic B",
                stance: "It does not.",
                url: "javascript:alert(1)",
              },
            ],
          },
        ],
        sources: [
          {
            publisher: "Synthetic A",
            title: "Source A",
            url: "https://a.example/x",
          },
          {
            publisher: "Synthetic B",
            title: "Source B",
            url: "javascript:alert(1)",
          },
        ],
        canApprove: true,
        version: 42,
      },
      {
        kind: "article",
        id: "article",
        title: "Synthetic unread article",
        url: "https://a.example/unread",
        publishers: ["Synthetic A"],
        topics: ["wellness.sleep"],
        problems: [
          { code: "http_status", text: "The page could not be read." },
        ],
        storyId: null,
        canRefuse: true,
      },
    ],
  });
};
reset();

const RESULTS = {
  remove: "withdrawn",
  pause: "paused",
  resume: "resumed",
  retry: "released",
  approve_topic: "approved",
  refuse_topic: "rejected",
  retry_article: "retried",
  refuse_article: "refused",
  stop_publishing: "stopped",
  start_publishing: "started",
};
const STATES = { remove: "removed", pause: "paused", resume: "published" };
const act = ({ action, id = null }) => {
  if (STATES[action])
    world.stories = world.stories.map((story) =>
      story.id === id ? { ...story, state: STATES[action] } : story,
    );
  if (action.endsWith("_publishing"))
    world.publishing.on = action === "start_publishing";
  world.log.unshift({
    by: "one@staff.example",
    action,
    id,
    title: world.stories.find((story) => story.id === id)?.title ?? null,
    reason: null,
    at: "2026-12-29T10:00:00.000Z",
  });
  world.problems = world.problems.filter((entry) => entry.id !== id);
  return [200, { result: RESULTS[action] }];
};
const answer = (method, url, body) => {
  const route = url.pathname.replace(/^\/staff\/insights/, "");
  if (method === "POST" && route === "/actions") {
    if (world.refuse) return [409, { reason: world.refuse }];
    return act(body);
  }
  if (route === "")
    return [
      200,
      {
        staff: { email: "one@staff.example" },
        publishing: world.publishing,
        problems: world.problems,
        hasMore: false,
      },
    ];
  if (route === "/stories") {
    const from =
      world.stories.findIndex(
        ({ id }) => id === url.searchParams.get("after"),
      ) + 1;
    const page = world.stories.slice(from, from + 20);
    return [
      200,
      {
        stories: page,
        next: world.stories.length > from + 20 ? page.at(-1).id : null,
      },
    ];
  }
  if (route === "/actions") return [200, { actions: world.log }];
  if (route === "/story") {
    const id = url.searchParams.get("id");
    const story = [...world.stories, ...world.problems].find(
      (entry) => entry.id === id,
    );
    if (!story) return [404, {}];
    return [
      200,
      {
        story: {
          ...story,
          sources: [
            {
              publisher: "Synthetic Journal",
              title: "Synthetic study",
              url: "https://journal.example/study",
              publishedAt: null,
            },
          ],
          insight:
            story.state === "waiting"
              ? null
              : {
                  id,
                  headline: story.title,
                  label: "AI-generated summary",
                  expired: false,
                  image: null,
                  publishers: story.publishers,
                  publishedAt: story.publishedAt,
                  highlights: [{ text: "Synthetic highlight", sources: [0] }],
                  summary: [{ text: "Synthetic full summary", sources: [0] }],
                  limitations: [{ text: "Synthetic limitation", sources: [0] }],
                  sources: [
                    {
                      name: "Synthetic Journal",
                      credit: "Synthetic Journal",
                      title: "Synthetic study",
                      url: "https://journal.example/study",
                      publishedAt: null,
                    },
                  ],
                  validUntil: null,
                },
        },
      },
    ];
  }
  return [404, {}];
};
const readBody = async (req) => {
  let text = "";
  for await (const part of req) text += part;
  return text ? JSON.parse(text) : undefined;
};
const send = (res, [status, body]) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify({ success: status === 200, ...body }));
};
const listen = async (handler) => {
  const server = http.createServer(handler).listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  return server;
};
const backend = await listen(async (req, res) => {
  const url = new URL(req.url, "http://backend");
  const body = await readBody(req);
  world.calls.push({ method: req.method, url: req.url, body });
  if (world.hang) return;
  if (world.down) return send(res, [500, {}]);
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!world.tokens.has(token)) return send(res, [403, {}]);
  if (token !== TOKENS["one@staff.example"])
    return send(res, [403, { reason: "not_staff" }]);
  return send(res, answer(req.method, url, body));
});
const firebase = await listen(async (req, res) => {
  const { email, password } = await readBody(req);
  world.signIns.push({ url: req.url, email });
  const token = TOKENS[email];
  if (email === "busy@user.example")
    return send(res, [
      400,
      { error: { message: "TOO_MANY_ATTEMPTS_TRY_LATER : x" } },
    ]);
  if (!token)
    return send(res, [400, { error: { message: "EMAIL_NOT_FOUND" } }]);
  if (password !== PASSWORD)
    return send(res, [400, { error: { message: "INVALID_PASSWORD" } }]);
  return send(res, [
    200,
    { idToken: token, refreshToken: "secret-refresh", expiresIn: "3600" },
  ]);
});

// ---- The website and the browser.
const children = [];
const start = (command, args, env) => {
  const child = spawn(command, args, {
    env: { ...process.env, ...env },
    stdio: ["ignore", "pipe", "pipe"],
    detached: true,
  });
  children.push(child);
  return child;
};
let log = "";
const site = start(
  "node_modules/.bin/next",
  process.argv.includes("--built")
    ? ["start", "-p", String(PORT)]
    : ["dev", "--turbopack", "-p", String(PORT)],
  {
    KAIZEN_API_BASE_URL: `http://127.0.0.1:${backend.address().port}/`,
    FIREBASE_WEB_API_KEY: "synthetic-key",
    FIREBASE_AUTH_EMULATOR_HOST: `127.0.0.1:${firebase.address().port}`,
    NEXT_TELEMETRY_DISABLED: "1",
  },
);
for (const stream of [site.stdout, site.stderr])
  stream.on("data", (data) => (log += data));

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const until = async (what, test, limit = 15_000) => {
  for (const end = Date.now() + limit; Date.now() < end; await wait(50)) {
    const value = await test();
    if (value) return value;
  }
  throw new Error(`waited for: ${what}`);
};

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "insight-staff-"));
start(
  process.env.CHROME_PATH ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--window-size=1100,1400",
    "about:blank",
  ],
);

/** The few browser commands that the checks need. */
const openBrowser = async () => {
  const portFile = path.join(profile, "DevToolsActivePort");
  const port = await until("Chrome", () =>
    fs.existsSync(portFile)
      ? fs.readFileSync(portFile, "utf8").split("\n")[0]
      : null,
  );
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const socket = new WebSocket(
    targets.find(({ type }) => type === "page").webSocketDebuggerUrl,
  );
  await new Promise((resolve) => socket.addEventListener("open", resolve));
  const waiting = new Map();
  let last = 0;
  socket.addEventListener("message", ({ data }) => {
    const { id, result, error } = JSON.parse(data);
    if (!id) return;
    waiting.get(id)(error ? Promise.reject(new Error(error.message)) : result);
    waiting.delete(id);
  });
  const command = (method, params = {}) =>
    new Promise((resolve) => {
      waiting.set(++last, resolve);
      socket.send(JSON.stringify({ id: last, method, params }));
    });
  const run = async (expression) => {
    const { result, exceptionDetails } = await command("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (exceptionDetails)
      throw new Error(exceptionDetails.exception?.description ?? "page error");
    return result.value;
  };
  const text = () => run("document.body?.innerText ?? ''").catch(() => "");
  const press = (name, title, then) =>
    until(`button "${name}"${title ? ` of ${title}` : ""}`, () =>
      run(`(() => {
        const title = ${JSON.stringify(title ?? null)};
        const scope = document.querySelector("dialog[open]") ??
          (title === null
            ? document
            : [...document.querySelectorAll("[data-entry]")].find((entry) =>
                entry.innerText.includes(title)));
        const button = scope && [...scope.querySelectorAll("button, a")].find(
          (item) => item.innerText.trim() === ${JSON.stringify(name)} && !item.disabled);
        if (button) ${then};
        return Boolean(button);
      })()`),
    );
  const see = (part) =>
    until(`"${part}" on the page`, async () => (await text()).includes(part));
  return {
    command,
    run,
    text,
    see,
    open: async (url, part) => {
      await command("Page.navigate", { url });
      await until("the page", () =>
        run(
          "document.readyState === 'complete' && location.href !== 'about:blank'",
        ).catch(() => false),
      );
      if (part) await see(part);
      // React must have taken over the buttons.
      await wait(300);
    },
    // Clicks the button with this exact name, inside the entry with this title.
    click: (name, title) => press(name, title, "button.click()"),
    seeButton: (name, title) => press(name, title, "true"),
    fill: (name, value) =>
      run(`(() => {
        const input = document.querySelector('[name="${name}"]');
        const type = input.tagName === "SELECT" ? HTMLSelectElement : HTMLInputElement;
        Object.getOwnPropertyDescriptor(type.prototype, "value").set.call(input, ${JSON.stringify(value)});
        input.dispatchEvent(new Event(input.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
      })()`),
    cookies: async () =>
      (await command("Network.getAllCookies")).cookies.filter(
        ({ domain }) => domain === "localhost",
      ),
  };
};

const checks = [];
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

try {
  await until(
    "the website",
    () => fetch(`${SITE}/robots.txt`).catch(() => null),
    30_000,
  );
  const page = await openBrowser();
  const signIn = async (email, password = PASSWORD) => {
    await page.fill("email", email);
    await page.fill("password", password);
    await page.click("Sign in");
  };
  const begin = async () => {
    reset();
    await page.command("Network.clearBrowserCookies");
    await page.open(PAGE, "Sign in");
    await signIn("one@staff.example");
    await page.see("Synthetic sleep story");
    world.calls = [];
  };
  const posted = () =>
    world.calls
      .filter(({ method }) => method === "POST")
      .map(({ body }) => JSON.stringify(body))
      .join();
  const pageHas = async (...parts) => {
    const text = await page.text();
    return parts.map((part) => text.includes(part)).join();
  };

  // 1, 10
  await check(
    "signed out: a form, and nothing was asked",
    "200/true/0",
    async () => {
      const response = await fetch(PAGE);
      const html = await response.text();
      return `${response.status}/${html.includes('type="password"')}/${world.calls.length}`;
    },
  );
  await check(
    "headers: not kept, not indexed, not framed, no analytics",
    "true/noindex, nofollow/same-origin/DENY/frame-ancestors 'none'/false",
    async () => {
      const { headers, ...response } = await fetch(PAGE).then(
        async (answer) => ({
          headers: answer.headers,
          html: await answer.text(),
        }),
      );
      return [
        headers.get("cache-control").includes("no-store"),
        headers.get("x-robots-tag"),
        headers.get("referrer-policy"),
        headers.get("x-frame-options"),
        headers.get("content-security-policy"),
        /googletagmanager|google-analytics|clarity/.test(response.html),
      ].join("/");
    },
  );
  await check("a made-up session shows the form", "true/false", async () => {
    const html = await (
      await fetch(PAGE, { headers: { cookie: "kaizen_staff=a.b.c" } })
    ).text();
    return `${html.includes('type="password"')}/${html.includes("Synthetic")}`;
  });

  // 3
  await page.open(PAGE, "Sign in");
  const refusal = async (email, password) => {
    await page.open(PAGE, "Sign in");
    await signIn(email, password);
    return until("an answer", () =>
      page.run(
        `document.querySelector('[role="alert"]:not(next-route-announcer *)')?.innerText`,
      ),
    );
  };
  await check("wrong email and wrong password: one answer", true, async () => {
    const email = await refusal("nobody@user.example", PASSWORD);
    const password = await refusal("one@staff.example", "wrong");
    return email === password && /wrong/i.test(email);
  });
  await check("too many tries: says so", true, async () =>
    /too many/i.test(await refusal("busy@user.example", PASSWORD)),
  );
  await check(
    "a reader of the app gets no session and sees no story",
    "true/0/false",
    async () => {
      const text = await refusal("reader@user.example", PASSWORD);
      return `${/not on the staff list/i.test(text)}/${(await page.cookies()).length}/${await pageHas("Synthetic")}`;
    },
  );

  // 2
  await begin();
  await check(
    "the session: hidden from scripts, only for /staff, one hour, one secret",
    "kaizen_staff/true/Lax/|/staff/true/true/false",
    async () => {
      const [cookie, ...others] = await page.cookies();
      const hours = (cookie.expires - Date.now() / 1000) / 3600;
      const html = await page.run("document.documentElement.outerHTML");
      return `${[cookie, ...others].map(({ name }) => name)}/${cookie.httpOnly}/${cookie.sameSite}/${await page.run("document.cookie")}|${cookie.path}/${hours > 0.9 && hours <= 1}/${(await page.run("location.href")) === PAGE}/${/staff-token|secret-refresh|synthetic-key|synthetic-password/.test(html + cookie.value.replace(TOKENS["one@staff.example"], ""))}`;
    },
  );

  // 4, 9
  await check(
    "problems: reason, and only the buttons that can help",
    "true,true,true/Try again,Remove/Remove/Approve,Refuse/Try again,Stop reading it",
    async () => {
      const buttons = (title) =>
        page.run(
          `[...[...document.querySelectorAll("[data-entry]")].find((entry) => entry.innerText.includes(${JSON.stringify(title)})).querySelectorAll("button")].filter((button) => !button.closest("dialog")).map((button) => button.innerText.trim()).join()`,
        );
      return [
        await pageHas(
          "The page has a new title.",
          "The sources do not agree.",
          "They differ about coffee.",
        ),
        await buttons("Synthetic held story"),
        await buttons("Synthetic sensitive story"),
        await buttons("Synthetic topic"),
        await buttons("Synthetic unread article"),
      ].join("/");
    },
  );
  await check(
    "titles are text, and only https opens",
    "true/undefined/0",
    async () => {
      return `${await pageHas(XSS)}/${await page.run("window.hacked")}/${await page.run(`document.querySelectorAll('a[href^="javascript"]').length`)}`;
    },
  );
  if (process.env.E2E_SHOTS) {
    const shoot = async (name, width, height) => {
      await page.command("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width < 600,
      });
      await wait(300);
      const { data } = await page.command("Page.captureScreenshot", {
        captureBeyondViewport: false,
      });
      fs.writeFileSync(
        path.join(process.env.E2E_SHOTS, `${name}.png`),
        Buffer.from(data, "base64"),
      );
    };
    await shoot("staff-wide", 1100, 2000);
    await shoot("staff-phone", 390, 2600);
    await page.click("Remove", "Synthetic sleep story");
    await shoot("staff-remove-phone", 390, 800);
    await page.click("Cancel");
    await page.open(`${PAGE}/story?id=sleep`, "Synthetic full summary");
    await shoot("staff-story-wide", 1100, 1200);
    await page.command("Emulation.clearDeviceMetricsOverride");
    await page.command("Network.clearBrowserCookies");
    await page.open(PAGE, "Sign in");
    await shoot("staff-sign-in", 390, 800);
    await page.command("Emulation.clearDeviceMetricsOverride");
    await begin();
  }

  // 4, 6
  await check(
    "pause, then resume: the right story, and the page follows",
    '{"action":"pause","id":"walk"},{"action":"resume","id":"walk"}/published',
    async () => {
      await page.click("Pause", "Synthetic walking story");
      await page.click("Resume", "Synthetic walking story");
      await page.seeButton("Pause", "Synthetic walking story");
      return `${posted()}/${world.stories.find(({ id }) => id === "walk").state}`;
    },
  );
  await check(
    "try again and approve carry the version that was shown",
    '{"action":"retry","id":"held","version":7},{"action":"approve_topic","id":"topic","version":42},{"action":"retry_article","id":"article"}/false,false,false',
    async () => {
      world.calls = [];
      await page.click("Try again", "Synthetic held story");
      await until(
        "held gone",
        async () => !(await page.text()).includes("The page has a new title."),
      );
      await page.click("Approve", "Synthetic topic");
      await until(
        "topic gone",
        async () => !(await page.text()).includes("They differ about coffee."),
      );
      await page.click("Try again", "Synthetic unread article");
      await until(
        "article gone",
        async () => !(await page.text()).includes("Synthetic unread article"),
      );
      return `${posted()}/${await pageHas("Synthetic held story", "They differ about coffee.", "Synthetic unread article")}`;
    },
  );

  // 5
  await check(
    "remove: Cancel does nothing, the second click removes",
    '/{"action":"remove","id":"sleep","reason":"unsafe"}/true/false',
    async () => {
      world.calls = [];
      await page.click("Remove", "Synthetic sleep story");
      await page.see("can’t be undone");
      await page.click("Cancel");
      await wait(300);
      const before = posted();
      await page.click("Remove", "Synthetic sleep story");
      await page.fill("reason", "unsafe");
      await page.click("Remove for good");
      await page.see("Removed");
      const entry = `[...document.querySelectorAll("[data-entry]")].find((item) => item.innerText.includes("Synthetic sleep story")).innerText`;
      await until("the new state", async () =>
        (await page.run(entry)).includes("Removed"),
      );
      return `${before}/${posted()}/${await pageHas("one@staff.example")}/${/Pause|Resume/.test(await page.run(entry))}`;
    },
  );
  await check(
    "stop all new stories asks first, start does not",
    '{"action":"stop_publishing"},{"action":"start_publishing"}/true',
    async () => {
      world.calls = [];
      await page.click("Stop new stories");
      await page.see("Stories that are out stay out");
      await page.click("Stop");
      await page.see("New stories are stopped");
      await page.click("Start again");
      await page.see("New stories are published");
      return `${posted()}/${world.publishing.on}`;
    },
  );
  await check(
    "a refused action explains, and nothing changed",
    "true/published",
    async () => {
      world.refuse = "changed";
      await page.click("Pause", "Synthetic walking story");
      await page.see("changed since you opened");
      world.refuse = null;
      return `${await pageHas("Synthetic walking story")}/${world.stories.find(({ id }) => id === "walk").state}`;
    },
  );

  // The full story
  await check(
    "one story: full text, limits, source, and its actions",
    'true,true,true/true/{"action":"pause","id":"walk"}/true',
    async () => {
      world.calls = [];
      await page.click("Synthetic walking story", "Synthetic walking story");
      await page.see("Synthetic full summary");
      const parts = await pageHas(
        "Synthetic highlight",
        "Synthetic limitation",
        "Synthetic study",
      );
      const url = (await page.run("location.href")).endsWith(
        "/staff/insights/story?id=walk",
      );
      await wait(300);
      await page.click("Pause");
      await page.seeButton("Resume");
      return `${parts}/${url}/${posted()}/${await pageHas("Synthetic full summary")}`;
    },
  );
  await check(
    "a story without a summary, and one that is not there",
    "true/true",
    async () => {
      reset();
      await page.open(`${PAGE}/story?id=fixed`, "Synthetic sensitive story");
      const waiting = await pageHas("no summary");
      await page.open(`${PAGE}/story?id=missing`);
      await page.see("not found");
      return `${waiting}/${await pageHas("Back")}`;
    },
  );
  await check("an odd ID never reaches the backend", "0", async () => {
    world.calls = [];
    await page.open(`${PAGE}/story?id=${encodeURIComponent("a/../../users")}`);
    await page.see("not found");
    return String(world.calls.length);
  });

  // 11
  await check("older stories and back", "false,true/true", async () => {
    await page.open(PAGE, "Synthetic sleep story");
    await page.click("Older stories");
    await page.see("Older story 19");
    const older = await pageHas("Synthetic sleep story", "Older story 18");
    await page.click("Newest stories");
    await page.see("Synthetic sleep story");
    return `${older}/true`;
  });

  // 7
  await check(
    "an outage says so, and shows no empty list",
    "true,false,false",
    async () => {
      world.down = true;
      await page.open(PAGE);
      await page.see("couldn’t load");
      const parts = await pageHas("couldn’t load", "Nothing needs", "Sign in");
      world.down = false;
      return parts;
    },
  );
  await check(
    "no answer to an action: not called a success",
    "true/false",
    async () => {
      await page.open(PAGE, "Synthetic sleep story");
      world.hang = true;
      await page.click("Pause", "Synthetic walking story");
      await page.see("don’t know");
      world.hang = false;
      return `true/${await pageHas("Paused")}`;
    },
  );
  world.hang = false;

  // 8
  await check("the session ends in the middle", "true/false", async () => {
    await page.open(PAGE, "Synthetic sleep story");
    world.tokens.clear();
    await page.click("Pause", "Synthetic walking story");
    await page.see("Sign in");
    return `${await pageHas("session ended")}/${await pageHas("Synthetic")}`;
  });

  // 2
  await check("sign out ends the session", "0/true/false", async () => {
    await begin();
    await page.click("Sign out");
    await page.see("Password");
    const cookies = (await page.cookies()).length;
    await page.open(PAGE, "Password");
    return `${cookies}/true/${await pageHas("Synthetic")}`;
  });

  // 12
  await check("another website cannot run an action", "true/", async () => {
    await begin();
    // The real call of the page, repeated with another origin.
    const id = await page.run(`(async () => {
        const original = window.fetch;
        let action;
        window.fetch = (input, init) => {
          const headers = new Headers(init?.headers);
          if (headers.get("next-action")) {
            action = JSON.stringify({ id: headers.get("next-action"), body: init.body });
            return Promise.reject(new Error("stopped"));
          }
          return original(input, init);
        };
        const entry = [...document.querySelectorAll("[data-entry]")].find((item) => item.innerText.includes("Synthetic walking story"));
        [...entry.querySelectorAll("button")].find((item) => item.innerText.trim() === "Pause").click();
        for (let tries = 0; tries < 40 && !action; tries++) await new Promise((resolve) => setTimeout(resolve, 50));
        window.fetch = original;
        return action;
      })()`);
    const { id: action, body } = JSON.parse(id);
    const [cookie] = await page.cookies();
    const call = (origin) =>
      fetch(PAGE, {
        method: "POST",
        headers: {
          origin,
          "next-action": action,
          "content-type": "text/plain;charset=UTF-8",
          accept: "text/x-component",
          cookie: `${cookie.name}=${cookie.value}`,
        },
        body,
      });
    world.calls = [];
    const { status } = await call("https://evil.example");
    const refused = posted();
    await call(SITE);
    if (!posted()) throw new Error("the repeated call never works");
    return `${status >= 400}/${refused}`;
  });
} finally {
  for (const child of children)
    try {
      process.kill(-child.pid);
    } catch {
      // It has already stopped.
    }
  for (const server of [backend, firebase]) {
    server.closeAllConnections();
    server.close();
  }
  await wait(500);
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
}
const failed = checks.filter(({ passed }) => !passed).length;
console.log(`${checks.length - failed}/${checks.length} passed`);
if (process.env.E2E_ARTIFACT)
  fs.writeFileSync(process.env.E2E_ARTIFACT, JSON.stringify(checks, null, 2));
if (failed) console.log(log.slice(-1500));
process.exit(failed ? 1 : 0);
