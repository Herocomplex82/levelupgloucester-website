// functions/api/photo-release.js
// Standalone photo/video release (photo-release.html), signed any time,
// not tied to a workshop registration or payment.
import { isValidEmail, requireFields } from "../../lib/validate.js";
import { insertPhotoRelease } from "../../lib/db.js";

const MAX_FIELD_LENGTH = 500;
const CONSENT_VALUES = ["granted", "declined"];
const NAME_USAGE_VALUES = ["first_name", "none"];
const USE_FLAGS = ["useWebsite", "useSocial", "usePrint", "usePress"];
const TEXT_FIELDS = ["parentName", "email", "phone", "childNames", "signatureName"];

function badRequest(error) {
  return Response.json({ error }, { status: 400 });
}

function validate(body) {
  const missing = requireFields(body, ["parentName", "email", "childNames", "consent", "signatureName"]);
  if (missing.length > 0) return `Missing fields: ${missing.join(", ")}`;

  const tooLong = TEXT_FIELDS.find(
    (f) => body[f] != null && (typeof body[f] !== "string" || body[f].length > MAX_FIELD_LENGTH)
  );
  if (tooLong) return `${tooLong} is too long`;

  if (!isValidEmail(body.email)) return "Invalid email";
  if (!CONSENT_VALUES.includes(body.consent)) return "consent must be granted or declined";
  if (body.guardianConfirmed !== true) return "Please confirm you are the parent or legal guardian";

  if (body.consent === "granted") {
    if (!USE_FLAGS.some((f) => body[f] === true)) return "Please choose at least one way we may use photos";
    if (!NAME_USAGE_VALUES.includes(body.nameUsage)) return "nameUsage must be first_name or none";
  }
  return null;
}

function toRecord(body) {
  const granted = body.consent === "granted";
  const flag = (f) => (granted && body[f] === true ? 1 : 0);
  return {
    parentName: body.parentName.trim(),
    email: body.email.trim(),
    phone: body.phone ? body.phone.trim() : null,
    childNames: body.childNames.trim(),
    consent: body.consent,
    useWebsite: flag("useWebsite"),
    useSocial: flag("useSocial"),
    usePrint: flag("usePrint"),
    usePress: flag("usePress"),
    nameUsage: granted ? body.nameUsage : "none",
    signatureName: body.signatureName.trim(),
    signedAt: new Date().toISOString(),
  };
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid JSON body");
  }
  if (!body || typeof body !== "object") return badRequest("Invalid JSON body");

  // Honeypot: real visitors never see or fill the hidden "website" field.
  if (body.website) return Response.json({ ok: true });

  const error = validate(body);
  if (error) return badRequest(error);

  try {
    await insertPhotoRelease(env.DB, toRecord(body));
  } catch (err) {
    console.error("photo-release insert failed:", err?.message);
    return Response.json({ error: "Could not save your form. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}
