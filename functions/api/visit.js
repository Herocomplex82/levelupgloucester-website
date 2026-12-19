// functions/api/visit.js
// Counts one visit per device per page per day. The only thing stored on the
// device is the date of its last visit.
import { recordPageVisit } from "../../lib/db.js";
import { easternDate, lastVisitDate } from "../../lib/visits.js";

const COUNTED_PAGES = new Set(
  ["sorry", "clue", "dnd", "uno", "taco-cat", "battleship", "forbidden-island", "guess-who", "the-mind", "puzzles", "pokemon", "magic"]
    .map((game) => `${game}-play-coach`)
);
const COOKIE_MAX_AGE_SECONDS = 400 * 24 * 60 * 60;

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const page = body?.page;
  if (!COUNTED_PAGES.has(page)) {
    return Response.json({ error: "Unknown page" }, { status: 400 });
  }

  const cookieName = `lug_visit_${page}`;
  const today = easternDate();
  const lastVisit = lastVisitDate(request.headers.get("Cookie"), cookieName);
  if (lastVisit === today) return new Response(null, { status: 204 });

  await recordPageVisit(env.DB, { page, visitDate: today, isReturning: lastVisit !== null });
  return new Response(null, {
    status: 204,
    headers: {
      "Set-Cookie": `${cookieName}=${today}; HttpOnly; Secure; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE_SECONDS}; Path=/api/visit`,
    },
  });
}
