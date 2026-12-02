import { describe, expect, it } from "vitest";
import { env } from "cloudflare:test";
import { insertWorkshopDay } from "../../lib/db.js";
import { onRequestGet } from "../../functions/api/workshop-days.js";

describe("GET /api/workshop-days", () => {
  it("returns upcoming workshop days with seatsRemaining", async () => {
    await insertWorkshopDay(env.DB, {
      title: "February Vacation Workshop",
      eventDate: "2027-02-17",
      location: "TBD",
      priceFullCents: 6500,
      priceHalfCents: 4000,
      capacity: 20,
    });

    const response = await onRequestGet({ env });
    expect(response.status).toBe(200);
    const body = await response.json();
    const day = body.find((d) => d.title === "February Vacation Workshop");
    expect(day.seatsRemaining).toBe(20);
  });

  it("reports halfDayOnly as half_day_only (defaults to 0)", async () => {
    await insertWorkshopDay(env.DB, {
      title: "Half Day Only Listing",
      eventDate: "2027-02-18",
      location: "TBD",
      priceFullCents: 6500,
      priceHalfCents: 4000,
      capacity: 20,
      halfDayOnly: true,
    });
    await insertWorkshopDay(env.DB, {
      title: "Regular Listing",
      eventDate: "2027-02-19",
      location: "TBD",
      priceFullCents: 6500,
      priceHalfCents: 4000,
      capacity: 20,
    });

    const body = await (await onRequestGet({ env })).json();
    expect(body.find((d) => d.title === "Half Day Only Listing").half_day_only).toBe(1);
    expect(body.find((d) => d.title === "Regular Listing").half_day_only).toBe(0);
  });
});
