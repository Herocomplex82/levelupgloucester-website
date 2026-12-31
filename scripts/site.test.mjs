// Checks the public pages against each other: run with `npm run test:site`.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { applyShell, ORG_EMAIL_HTML } from "./site-shell.mjs";

const pages = readdirSync(".").filter((file) => file.endsWith(".html"));
const html = Object.fromEntries(pages.map((file) => [file, readFileSync(file, "utf8").replace(/\r\n/g, "\n")]));
const withShell = pages.filter((file) => html[file].includes('<footer id="contact">'));

test("every page has the current shared header and footer", () => {
  for (const file of withShell) assert.equal(applyShell(file, html[file]), html[file], `${file}: run npm run shell`);
});

test("every page with the shared footer has a title, one h1 and a description", () => {
  for (const file of withShell) {
    assert.match(html[file], /<title>[^<]+<\/title>/, file);
    assert.equal(html[file].match(/<h1[\s>]/g)?.length, 1, `${file}: h1 count`);
    assert.match(html[file], /<meta name="description" content="[^"]{20,}"/, file);
  }
});

test("internal links, anchors and images point at something real", () => {
  const broken = [];
  for (const file of pages) {
    const markup = html[file].replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
    for (const [, , target] of markup.matchAll(/\s(href|src)="([^"]*)"/g)) {
      if (!target || /^(https?:|mailto:|tel:|data:|\/api\/)/.test(target)) continue;
      const [path, anchor] = target.replace(/^\//, "").split("#");
      const page = path === "" ? (target.startsWith("/") ? "index.html" : file) : path;
      if (!existsSync(page)) broken.push(`${file} -> ${target}`);
      else if (anchor && page.endsWith("-play-coach.html") === false && !html[page]?.includes(`id="${anchor}"`)) broken.push(`${file} -> ${target}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("main pages carry enough content to stand alone", () => {
  for (const file of ["index", "about", "programs", "get-involved", "contact", "donate", "privacy"]) {
    const words = html[`${file}.html`].match(/<main>([\s\S]*)<\/main>/)[1].replace(/<[^>]+>/g, " ").split(/\s+/).length;
    assert.ok(words >= 120, `${file}: ${words} words`);
  }
});

// --- Google Analytics ---------------------------------------------------
const { runInNewContext } = await import("node:vm");
const { readFileSync: readText, readdirSync: listDir } = await import("node:fs");
const ANALYTICS_TAG = '<script src="/assets/analytics.js" defer></script>';

function runAnalytics(url, { referrer = "", stored = {} } = {}) {
  const scripts = [];
  const window = {};
  const context = {
    window,
    location: new URL(url),
    URL,
    URLSearchParams,
    Date,
    document: { referrer, createElement: () => ({}), head: { append: (node) => scripts.push(node) } },
    sessionStorage: { getItem: (key) => stored[key] ?? null, setItem: (key, value) => { stored[key] = value; } },
  };
  runInNewContext(readText("assets/analytics.js", "utf8"), context);
  const calls = Array.from(window.dataLayer ?? [], (args) => JSON.parse(JSON.stringify([...args])));
  return { scripts, calls, sent: JSON.stringify(calls), events: calls.filter(([kind]) => kind === "event").map(([, name]) => name) };
}

test("analytics loads only on the live site", () => {
  assert.equal(runAnalytics("http://127.0.0.1:8799/").scripts.length, 0);
  assert.equal(runAnalytics("https://abc.levelup-website-dyf.pages.dev/").scripts.length, 0);
  assert.equal(runAnalytics("https://www.levelupgloucester.org/").scripts.length, 1);
  // Copied from the "Measurement ID" field of our own web stream in Google Analytics.
  assert.match(runAnalytics("https://www.levelupgloucester.org/").scripts[0].src, /id=G-LXN9KE95VG$/);
});

test("analytics never sends checkout ids or other query text, and keeps campaign labels", () => {
  const page = runAnalytics("https://www.levelupgloucester.org/donate-success?session_id=cs_live_SECRET&email=a@b.c&utm_source=flyer#x", {
    referrer: "https://www.levelupgloucester.org/register-success?session_id=cs_live_OTHER",
  });
  assert.doesNotMatch(page.sent, /SECRET|OTHER|session_id|a@b\.c/);
  assert.match(page.sent, /donate-success\?utm_source=flyer/);
});

const AD_CLICK_URL = "https://www.levelupgloucester.org/register?gclid=CLICK1&utm_source=google&email=a@b.c";
const consentOf = ({ calls }) => calls.find(([kind]) => kind === "consent")[2];

test("visitors who did not come from our Google ads get no advertising permissions", () => {
  for (const url of ["https://www.levelupgloucester.org/", "https://www.levelupgloucester.org/?gclid=", "https://www.levelupgloucester.org/?utm_source=google"]) {
    const stored = {};
    assert.deepEqual(consentOf(runAnalytics(url, { stored })), { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }, url);
    assert.deepEqual(stored, {}, url);
  }
});

test("an ad click is measured from landing until the visitor is back from checkout", () => {
  for (const label of ["gclid", "gbraid", "wbraid"]) {
    const stored = {};
    const landing = runAnalytics(`https://www.levelupgloucester.org/register?${label}=CLICK1`, { stored });
    assert.match(landing.sent, new RegExp(`register\\?${label}=CLICK1`));
    const done = runAnalytics("https://www.levelupgloucester.org/register-success?session_id=cs_live_SECRET", { stored });
    for (const page of [landing, done]) {
      assert.equal(consentOf(page).ad_storage, "granted", label);
      assert.equal(consentOf(page).ad_user_data, "granted", label);
    }
    assert.deepEqual(done.events, ["registration_complete"]);
    assert.doesNotMatch(done.sent, /SECRET|session_id/);
    assert.doesNotMatch(JSON.stringify(stored), /CLICK1/);
  }
});

test("ad personalization and Google signals stay off, even after an ad click", () => {
  for (const url of ["https://www.levelupgloucester.org/", AD_CLICK_URL]) {
    const { sent } = runAnalytics(url);
    for (const setting of ['"ad_personalization":"denied"', '"allow_google_signals":false', '"allow_ad_personalization_signals":false']) {
      assert.ok(sent.includes(setting), `${url}: ${setting}`);
    }
    assert.doesNotMatch(sent, /a@b\.c/);
  }
});

test("the privacy policy describes ad-click cookies and no longer denies having any", () => {
  const policy = readText("privacy.html", "utf8");
  assert.doesNotMatch(policy, /no advertising cookies|keep its advertising features off/);
  assert.match(policy, /Google ads/);
  assert.match(policy, /90 days/);
  assert.match(policy, /myadcenter\.google\.com/);
});

test("a finished donation or registration counts once, and only after checkout", () => {
  const stored = {};
  const url = "https://www.levelupgloucester.org/donate-success?session_id=cs_1";
  assert.deepEqual(runAnalytics(url, { stored }).events, ["donation_complete"]);
  assert.deepEqual(runAnalytics(url, { stored }).events, []);
  assert.deepEqual(runAnalytics("https://www.levelupgloucester.org/register-success.html?session_id=cs_2").events, ["registration_complete"]);
  assert.deepEqual(runAnalytics("https://www.levelupgloucester.org/donate-success").events, []);
});

test("analytics stays off Play Coach, photo release, raffle and admin pages", () => {
  const tagged = listDir(".").filter((file) => file.endsWith(".html") && readText(file, "utf8").includes("analytics.js"));
  assert.deepEqual(tagged.filter((file) => /play-coach|photo-release|raffle|admin/.test(file)), []);
  for (const file of ["index.html", "register.html", "donate.html", "register-success.html", "donate-success.html"]) {
    assert.equal(readText(file, "utf8").split(ANALYTICS_TAG).length, 2, file);
  }
});

test("the organization's own email is readable without JavaScript in every footer and on Contact and About", () => {
  const visible = (text) => text.split(ORG_EMAIL_HTML).length - 1;
  for (const file of withShell) assert.ok(visible(html[file]) >= 1, `${file}: footer`);
  for (const file of ["contact.html", "about.html"]) assert.equal(visible(html[file]), 2, file);
});
