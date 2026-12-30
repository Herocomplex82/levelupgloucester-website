// Copies only the public site into dist/ for `wrangler pages deploy`.
// Pages direct upload ignores .assetsignore, so anything in the upload
// directory becomes a public URL. Functions are still bundled from ./functions
// (and its ../lib imports) because wrangler reads them from the project root.
//
// Pass --preview to build while the mailing address is still unconfirmed.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { ADDRESS_MARKER, pageUrl } from "./site-shell.mjs";

const OUT = "dist";
const PUBLIC_DIRS = ["assets", "images"];
const PUBLIC_FILES = ["CNAME", "robots.txt"];
// Pages that work but should not be offered to search engines.
const NOT_IN_SITEMAP = /^(404|admin|raffle|sweepstakes|photo-release|.+-success)\.html$/;

const pages = readdirSync(".").filter((file) => file.endsWith(".html"));

const unfinished = pages.filter((file) => readFileSync(file, "utf8").includes(ADDRESS_MARKER));
if (unfinished.length > 0 && !process.argv.includes("--preview")) {
  throw new Error(
    `The mailing address is not set (${unfinished.length} pages). ` +
      "Set MAILING_ADDRESS in scripts/site-shell.mjs, then run `npm run shell`."
  );
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);

for (const file of [...pages, ...PUBLIC_FILES]) cpSync(file, `${OUT}/${file}`);

for (const dir of PUBLIC_DIRS) {
  if (existsSync(dir)) {
    cpSync(dir, `${OUT}/${dir}`, { recursive: true });
  }
}

const urls = pages.filter((file) => !NOT_IN_SITEMAP.test(file)).map((file) => `  <url><loc>${pageUrl(file)}</loc></url>`);
writeFileSync(
  `${OUT}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);

console.log(`Built ${OUT}/: ${readdirSync(OUT).join(", ")}`);
