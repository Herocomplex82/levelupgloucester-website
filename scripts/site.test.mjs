// Checks the public pages against each other: run with `npm run test:site`.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { applyShell } from "./site-shell.mjs";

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
