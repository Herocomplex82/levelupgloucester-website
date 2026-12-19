// test/api/visit.test.js
import { env } from "cloudflare:test";
import { beforeEach, describe, expect, it } from "vitest";
import { onRequestPost } from "../../functions/api/visit.js";
import { onRequestGet as entriesHandler } from "../../functions/api/admin/entries.js";
import { listPageVisits } from "../../lib/db.js";
import { easternDate } from "../../lib/visits.js";

const PAGE = "sorry-play-coach";

function visit(body, cookie) {
  const headers = { "Content-Type": "application/json" };
  if (cookie) headers.Cookie = cookie;
  const request = new Request("https://example.com/api/visit", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return onRequestPost({ request, env });
}

describe("POST /api/visit", () => {
  beforeEach(async () => {
    await env.DB.prepare("DELETE FROM page_visits").run();
  });

  it.each([
    "sorry", "clue", "dnd", "uno", "taco-cat", "battleship",
    "forbidden-island", "guess-who", "the-mind", "puzzles", "pokemon", "magic",
  ])("counts the %s Play Coach", async (game) => {
    const response = await visit({ page: `${game}-play-coach` });
    expect(response.status).toBe(204);
  });

  it("counts a first visit as new and sets a cookie holding only today's date", async () => {
    const response = await visit({ page: PAGE });
    expect(response.status).toBe(204);
    expect(response.headers.get("Set-Cookie")).toContain(`lug_visit_${PAGE}=${easternDate()};`);
    expect(await listPageVisits(env.DB)).toEqual([
      { page: PAGE, visit_date: easternDate(), new_visits: 1, return_visits: 0 },
    ]);
  });

  it("counts a visit after an earlier day as returning", async () => {
    await visit({ page: PAGE }, `other=1; lug_visit_${PAGE}=2026-01-02`);
    const [row] = await listPageVisits(env.DB);
    expect(row).toMatchObject({ new_visits: 0, return_visits: 1 });
  });

  it("does not count the same device twice in one day", async () => {
    const first = await visit({ page: PAGE });
    const cookie = first.headers.get("Set-Cookie").split(";")[0];
    expect((await visit({ page: PAGE }, cookie)).status).toBe(204);
    const [row] = await listPageVisits(env.DB);
    expect(row).toMatchObject({ new_visits: 1, return_visits: 0 });
  });

  it("adds separate devices into one daily row", async () => {
    await visit({ page: PAGE });
    await visit({ page: PAGE });
    await visit({ page: PAGE }, `lug_visit_${PAGE}=2026-01-02`);
    const rows = await listPageVisits(env.DB);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ new_visits: 2, return_visits: 1 });
  });

  it("treats a malformed cookie as a first visit", async () => {
    await visit({ page: PAGE }, `lug_visit_${PAGE}=junk`);
    expect((await listPageVisits(env.DB))[0]).toMatchObject({ new_visits: 1, return_visits: 0 });
  });

  it.each([[{ page: "made-up" }], [{}], ["not json"], ["null"]])("rejects %j without counting", async (body) => {
    expect((await visit(body)).status).toBe(400);
    expect(await listPageVisits(env.DB)).toEqual([]);
  });
});

describe("easternDate", () => {
  it("uses Gloucester's date, not UTC's", () => {
    expect(easternDate(new Date("2026-12-20T03:00:00Z"))).toBe("2026-12-19");
  });
});

describe("GET /api/admin/entries?type=page_visits", () => {
  const URL_VISITS = "https://example.com/api/admin/entries?type=page_visits";

  it("requires an admin login", async () => {
    const response = await entriesHandler({ request: new Request(URL_VISITS), env });
    expect(response.status).toBe(401);
  });

  it("lists daily totals for an admin", async () => {
    const adminEnv = { ...env, DB: env.DB, ADMIN_TOKEN: "test-token" };
    await env.DB.prepare("DELETE FROM page_visits").run();
    await visit({ page: PAGE });
    const request = new Request(URL_VISITS, { headers: { Cookie: "levelup_admin=test-token" } });
    const response = await entriesHandler({ request, env: adminEnv });
    expect(await response.json()).toEqual([
      { page: PAGE, visit_date: easternDate(), new_visits: 1, return_visits: 0 },
    ]);
  });
});
