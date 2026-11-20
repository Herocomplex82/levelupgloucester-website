#!/usr/bin/env node
// Holiday Basket Sweepstakes drawing.
//
// Usage:
//   node scripts/sweepstakes/draw.js --sales zeffy-export.csv [--mailin mailin.csv] [--out results] [--dry-run]
//
//   --sales    Zeffy "Entry list" export (.xlsx as downloaded, or .csv). Column headers are auto-detected;
//              override with --email-col, --item-col, --qty-col, --name-col,
//              --first-col, --last-col if Zeffy's headers differ.
//   --mailin   Optional CSV of free entries (mail-in + Zeffy free online form) with columns:
//              Name, Email, Basket. Leave Basket blank to assign one at random.
//   --out      Output folder (default: sweepstakes-results)
//   --dry-run  Build and report entry totals without drawing winners.
//
// Writes one entries-<basket>.csv per basket plus winners.csv (winner + 2 alternates).
import { spawnSync } from "node:child_process";
import { randomInt } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { BASKETS } from "./baskets.js";
import { buildBasketEntries, drawWinners, matchBasket, parseCsv, tallyPurchases } from "./core.js";

const ALTERNATES = 2;
// Zeffy's "Entry list" export (XLSX, Nov 2026) has: Buyer first name, Buyer last name,
// Entry number, Entry type, Entry notes, Status, Phone Number. One row per entry, no email,
// so buyers are keyed by phone when no email column exists.
const CANDIDATES = {
  email: ["Email", "Email address", "Buyer email", "Payer email", "Purchaser email", "Phone Number", "Phone"],
  item: ["Entry type", "Ticket type", "Ticket", "Rate", "Item", "Item name", "Product"],
  qty: ["Quantity", "Qty", "Number of tickets"],
  name: ["Name", "Full name", "Buyer name", "Payer name"],
  first: ["First name", "First Name", "Buyer first name"],
  last: ["Last name", "Last Name", "Buyer last name"],
  status: ["Status"],
};

// Zeffy only exports XLSX. Convert with Python's openpyxl (no Node dependency needed).
function readTable(file) {
  if (!file.toLowerCase().endsWith(".xlsx")) return parseCsv(readFileSync(file, "utf8"));
  const py = [
    "import csv, sys, openpyxl",
    "ws = openpyxl.load_workbook(sys.argv[1], read_only=True, data_only=True).worksheets[0]",
    "w = csv.writer(sys.stdout)",
    "[w.writerow(['' if c is None else c for c in r]) for r in ws.iter_rows(values_only=True)]",
  ].join("\n");
  const res = spawnSync("python", ["-I", "-c", py, file], { encoding: "utf8" });
  if (res.status !== 0) throw new Error(`Could not read ${file} (needs Python + openpyxl): ${res.stderr || res.error}`);
  return parseCsv(res.stdout);
}

function parseArgs(argv) {
  const args = { out: "sweepstakes-results" };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i];
    if (flag === "--dry-run") args.dryRun = true;
    else if (flag.startsWith("--")) args[flag.slice(2)] = argv[++i];
  }
  return args;
}

function detectColumns(headers, args) {
  const lower = new Map(headers.map((h) => [h.toLowerCase(), h]));
  const find = (key) => args[`${key}-col`] ?? CANDIDATES[key].map((c) => lower.get(c.toLowerCase())).find(Boolean);
  const cols = Object.fromEntries(Object.keys(CANDIDATES).map((k) => [k, find(k)]));
  if (!cols.email || !cols.item) {
    throw new Error(
      `Could not find the email and/or item columns.\nHeaders in file: ${headers.join(" | ")}\n` +
        "Pass them explicitly, e.g. --email-col \"Email\" --item-col \"Ticket type\"",
    );
  }
  return cols;
}

function csvCell(value) {
  const text = String(value ?? "");
  // Neutralize spreadsheet formula injection from public-submitted names.
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
  return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
}

function writeCsv(file, header, rows) {
  const lines = [header, ...rows].map((r) => r.map(csvCell).join(","));
  writeFileSync(file, `${lines.join("\n")}\n`);
}

function loadMailIns(file) {
  if (!file) return { mailIns: [], problems: [] };
  const problems = [];
  const mailIns = parseCsv(readFileSync(file, "utf8")).flatMap((row, i) => {
    // Free online (Zeffy) entries don't name a basket; per the Official Rules a
    // blank Basket is assigned to a basket chosen at random.
    const blank = !(row.Basket ?? "").trim();
    const basketId = blank ? BASKETS[randomInt(BASKETS.length)].id : matchBasket(row.Basket, BASKETS);
    if (!basketId || !row.Name) {
      problems.push(`Free-entry row ${i + 2}: needs Name and a known Basket (got "${row.Basket}")`);
      return [];
    }
    if (blank) console.log(`Free entry for ${row.Name} assigned at random to ${basketId}`);
    return [{ name: row.Name, email: row.Email ?? "", basketId }];
  });
  return { mailIns, problems };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.sales) {
    console.error("Usage: node scripts/sweepstakes/draw.js --sales zeffy-export.csv [--mailin mailin.csv] [--out dir] [--dry-run]");
    process.exit(1);
  }

  const rows = readTable(args.sales);
  if (rows.length === 0) throw new Error(`No rows found in ${args.sales}`);
  const cols = detectColumns(Object.keys(rows[0]), args);
  console.log("Columns used:", cols);

  const { buyers, problems, skipped } = tallyPurchases(rows, cols, BASKETS);
  if (skipped) console.log(`Skipped ${skipped} entr${skipped === 1 ? "y" : "ies"} that aren't Active (refunded/cancelled).`);
  const mail = loadMailIns(args.mailin);
  const allProblems = [...problems, ...mail.problems];
  if (allProblems.length > 0) {
    console.error(`\n${allProblems.length} row(s) need attention before drawing:\n  ${allProblems.join("\n  ")}`);
    process.exit(1);
  }

  const entries = buildBasketEntries(buyers, mail.mailIns);
  mkdirSync(args.out, { recursive: true });
  const winnerRows = [];

  for (const basket of BASKETS) {
    const list = entries.get(basket.id) ?? [];
    const total = list.reduce((s, e) => s + e.entries, 0);
    console.log(`${basket.name.padEnd(36)} ${String(list.length).padStart(4)} entrants  ${String(total).padStart(5)} entries`);
    writeCsv(
      path.join(args.out, `entries-${basket.id}.csv`),
      ["Name", "Contact", "Entries", "Source"],
      list.map((e) => [e.name, e.email, e.entries, e.source]),
    );
    if (args.dryRun) continue;
    drawWinners(list, 1 + ALTERNATES, randomInt).forEach((w, i) => {
      winnerRows.push([basket.name, i === 0 ? "Winner" : `Alternate ${i}`, w.name, w.email, w.entries, total]);
    });
  }

  if (!args.dryRun) {
    writeCsv(
      path.join(args.out, "winners.csv"),
      ["Basket", "Place", "Name", "Contact", "Their entries", "Basket total entries"],
      winnerRows,
    );
    console.log(`\nDrawn at ${new Date().toISOString()}. Results in ${args.out}/winners.csv`);
  }
}

try {
  main();
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}
