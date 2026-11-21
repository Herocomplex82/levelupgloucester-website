import { describe, expect, it } from "vitest";
import { env } from "cloudflare:test";
import { onRequestPost } from "../../functions/api/photo-release.js";
import { onRequestGet as entriesHandler } from "../../functions/api/admin/entries.js";
import { listPhotoReleases } from "../../lib/db.js";

const URL_BASE = "https://levelupgloucester.org/api/photo-release";

function validBody(overrides = {}) {
  return {
    parentName: "Pat Guardian",
    email: "pat@example.com",
    phone: "978-555-0100",
    childNames: "Sam Guardian, Alex Guardian",
    consent: "granted",
    useWebsite: true,
    useSocial: true,
    usePrint: false,
    usePress: false,
    nameUsage: "first_name",
    guardianConfirmed: true,
    signatureName: "Pat Guardian",
    ...overrides,
  };
}

function post(body) {
  return onRequestPost({
    request: new Request(URL_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
    env,
  });
}

describe("POST /api/photo-release", () => {
  it("stores a granted release with the chosen uses", async () => {
    const response = await post(validBody({ parentName: "Granted Parent" }));
    expect(response.status).toBe(200);

    const rows = await listPhotoReleases(env.DB);
    const row = rows.find((r) => r.parent_name === "Granted Parent");
    expect(row.consent).toBe("granted");
    expect(row.use_website).toBe(1);
    expect(row.use_social).toBe(1);
    expect(row.use_print).toBe(0);
    expect(row.name_usage).toBe("first_name");
    expect(row.signed_at).toBeTruthy();
  });

  it("stores a decline and clears every use flag even if the client sent them", async () => {
    const response = await post(
      validBody({ parentName: "Declined Parent", consent: "declined", useWebsite: true, usePress: true })
    );
    expect(response.status).toBe(200);

    const row = (await listPhotoReleases(env.DB)).find((r) => r.parent_name === "Declined Parent");
    expect(row.consent).toBe("declined");
    expect(row.use_website + row.use_social + row.use_print + row.use_press).toBe(0);
    expect(row.name_usage).toBe("none");
  });

  it("rejects a grant with no uses selected", async () => {
    const response = await post(
      validBody({ useWebsite: false, useSocial: false, usePrint: false, usePress: false })
    );
    expect(response.status).toBe(400);
  });

  it("rejects missing required fields", async () => {
    const response = await post(validBody({ childNames: "" }));
    expect(response.status).toBe(400);
    expect((await response.json()).error).toContain("childNames");
  });

  it("rejects an invalid email", async () => {
    const response = await post(validBody({ email: "not-an-email" }));
    expect(response.status).toBe(400);
  });

  it("rejects an unknown consent value", async () => {
    const response = await post(validBody({ consent: "maybe" }));
    expect(response.status).toBe(400);
  });

  it("requires the guardian confirmation", async () => {
    const response = await post(validBody({ guardianConfirmed: false }));
    expect(response.status).toBe(400);
  });

  it("rejects overly long input", async () => {
    const response = await post(validBody({ childNames: "x".repeat(501) }));
    expect(response.status).toBe(400);
  });

  it("400s on malformed JSON", async () => {
    const response = await post("{not json");
    expect(response.status).toBe(400);
  });

  it("silently accepts but does not store honeypot submissions", async () => {
    const response = await post(validBody({ parentName: "Spam Bot", website: "http://spam.example" }));
    expect(response.status).toBe(200);
    const rows = await listPhotoReleases(env.DB);
    expect(rows.find((r) => r.parent_name === "Spam Bot")).toBeUndefined();
  });
});

describe("GET /api/admin/entries?type=photo_releases", () => {
  it("returns photo releases to an authorized admin", async () => {
    await post(validBody({ parentName: "Admin Visible" }));
    const response = await entriesHandler({
      request: new Request("https://levelupgloucester.org/api/admin/entries?type=photo_releases", {
        headers: { Cookie: "levelup_admin=correct-horse" },
      }),
      env: { ...env, ADMIN_TOKEN: "correct-horse" },
    });
    expect(response.status).toBe(200);
    const rows = await response.json();
    expect(rows.some((r) => r.parent_name === "Admin Visible")).toBe(true);
  });
});
