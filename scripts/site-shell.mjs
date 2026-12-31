// The one source for the header, menu and footer on every public page.
//
//   node scripts/site-shell.mjs      (or: npm run shell)
//
// Rewrites <header>, <footer id="contact">, the canonical link and any
// <!--address--> slot in each page below. Run it after editing this file or
// after rebuilding the game guides.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const SITE_URL = "https://www.levelupgloucester.org";

// The public mailing address, shown in the footer and on About, Contact, Donate and Privacy.
// If it is null the pages show a marker, and a production build refuses to run.
export const MAILING_ADDRESS = "53 Wheeler St, Gloucester, MA 01930";
export const ADDRESS_MARKER = "Mailing address to be confirmed";

const EMAIL = "levelupgloucester@gmail.com";

// The address on the organization's own domain. email_off keeps Cloudflare from hiding it from
// visitors without JavaScript, including Google's nonprofit reviewers.
const ORG_EMAIL = "info@levelupinc.org";
export const ORG_EMAIL_HTML = `<!--email_off--><a href="mailto:${ORG_EMAIL}">${ORG_EMAIL}</a><!--/email_off-->`;

const NAV = [
  ["about.html", "About"],
  ["programs.html", "Programs"],
  ["register.html", "Workshop Days"],
  ["get-involved.html", "Get Involved"],
  ["contact.html", "Contact"],
  ["donate.html", "Donate"],
];

// Pages that sit under a menu item but are not in the menu themselves.
const PARENT = { "board-of-directors.html": "about.html", "sample-schedules.html": "programs.html" };

const FACEBOOK_ICON =
  '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2h-3c-3.3 0-4.5 2.2-4.5 4.300v2.2H7V12h2.500v10H14V12h2.700l.5-3.500H14z"/></svg>';
const INSTAGRAM_ICON =
  '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>';

const addressHtml = () => MAILING_ADDRESS ?? `<mark class="todo">[${ADDRESS_MARKER}]</mark>`;

// Visit counting stays off pages a parent signs for photos on. Play Coach, raffle and admin pages have no shell.
const ANALYTICS_TAG = `    <script src="/assets/analytics.js" defer></script>\n`;
const NO_ANALYTICS = ["photo-release.html"];

export function pageUrl(file) {
  return file === "index.html" ? `${SITE_URL}/` : `${SITE_URL}/${file.replace(/\.html$/, "")}`;
}

function headerHtml(file) {
  const current = PARENT[file] ?? file;
  const links = NAV.map(([href, label]) => {
    const mark = href === current ? ' aria-current="page"' : "";
    return `                <a href="/${href}"${mark}>${label}</a>`;
  }).join("\n");
  return `<header>
        <div class="container header-inner">
            <a href="/index.html" class="logo"><img src="/images/logo.png" alt="Level Up Gloucester home" width="215" height="100" style="height:100px;width:auto;display:block;"></a>
            <nav aria-label="Main">
${links}
            </nav>
        </div>
    </header>`;
}

function footerHtml() {
  return `<footer id="contact">
        <div class="container">
            <div class="footer-grid">
                <div class="footer-col">
                    <h4>Level Up Gloucester</h4>
                    <p>Level Up Inc. is a 501(c)(3) nonprofit youth development organization. EIN 35-2976380.</p>
                    <p>Level Up Inc. also owns and uses the domain levelupinc.org. Official email: ${ORG_EMAIL_HTML}</p>
                    <p>Building leaders and community, one game at a time.</p>
                </div>
                <div class="footer-col">
                    <h4>Contact Us</h4>
                    <a href="mailto:${EMAIL}">${EMAIL}</a>
                    <a href="tel:978-309-9001">978-309-9001</a>
                    <p>${addressHtml()}</p>
                </div>
                <div class="footer-col">
                    <h4>Explore</h4>
                    <a href="/board-of-directors.html">Board of Directors</a>
                    <a href="/game-guides.html">Free Game Guides</a>
                    <a href="/privacy.html">Privacy Policy</a>
                    <div class="social-links">
                        <a href="https://www.facebook.com/LevelupGloucester" target="_blank" rel="noopener noreferrer" aria-label="Facebook">${FACEBOOK_ICON}</a>
                        <a href="https://www.instagram.com/levelupgloucester/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">${INSTAGRAM_ICON}</a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; Level Up Inc. All rights reserved.</p>
            </div>
        </div>
    </footer>`;
}

/** Returns the page with the shared parts applied. Pages without the shared footer come back unchanged. */
export function applyShell(file, html) {
  if (!html.includes('<footer id="contact">')) return html;
  const canonical = file === "404.html" ? "" : `    <link rel="canonical" href="${pageUrl(file)}">\n`;
  const analytics = NO_ANALYTICS.includes(file) ? "" : ANALYTICS_TAG;
  return html
    .replace(/ *<script src="\/assets\/analytics\.js"[^>]*><\/script>\n/g, "")
    .replace(/ *<link rel="(?:canonical"|stylesheet" href="\/assets\/shell\.css")[^>]*>\n/g, "")
    .replace(/<\/head>/, () => `${canonical}    <link rel="stylesheet" href="/assets/shell.css">\n${analytics}</head>`)
    .replace(/<header>[\s\S]*?<\/header>/, () => headerHtml(file))
    .replace(/<footer id="contact">[\s\S]*?<\/footer>/, footerHtml)
    .replace(/<!--address-->[\s\S]*?<!--\/address-->/g, () => `<!--address-->${addressHtml()}<!--/address-->`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  for (const file of readdirSync(".").filter((name) => name.endsWith(".html"))) {
    const before = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const after = applyShell(file, before);
    if (after === before) continue;
    writeFileSync(file, after);
    console.log(`Updated ${file}`);
  }
}
