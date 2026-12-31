// Google Analytics: counts visits, finished donations and finished registrations.
// Privacy rules (privacy.html describes them, so change both together):
// - runs only on the live site, never on previews
// - page addresses go out without their query string, so checkout ids never leave;
//   only utm_ campaign labels and Google's ad-click labels are kept
// - no form contents
// - ad measurement is on only for a visit that began with a click on one of our
//   Google ads, so Google Ads can count the donation or registration that followed;
//   ad personalization and Google signals stay off for everyone
(function () {
  const MEASUREMENT_ID = "G-LXN9KE95VG";
  const LIVE_HOSTS = ["www.levelupgloucester.org", "levelupgloucester.org"];
  const COMPLETIONS = { "/donate-success": "donation_complete", "/register-success": "registration_complete" };
  const AD_CLICK_LABELS = ["gclid", "gbraid", "wbraid"];
  const AD_VISIT_KEY = "from_google_ad";

  if (!LIVE_HOSTS.includes(location.hostname)) return;

  function cleanUrl(address) {
    if (!address) return "";
    const url = new URL(address);
    const campaign = new URLSearchParams([...url.searchParams].filter(([name]) => name.startsWith("utm_") || AD_CLICK_LABELS.includes(name)));
    return url.origin + url.pathname + (campaign.size ? `?${campaign}` : "");
  }

  // Remembered for this tab only, because Stripe's return address has no ad-click label.
  function isAdVisit() {
    const query = new URLSearchParams(location.search);
    if (AD_CLICK_LABELS.some((label) => query.get(label))) sessionStorage.setItem(AD_VISIT_KEY, "yes");
    return sessionStorage.getItem(AD_VISIT_KEY) === "yes";
  }

  const adMeasurement = isAdVisit() ? "granted" : "denied";

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: adMeasurement,
    ad_user_data: adMeasurement,
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  gtag("set", { page_location: cleanUrl(location.href), page_referrer: cleanUrl(document.referrer) });
  gtag("config", MEASUREMENT_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const completion = COMPLETIONS[location.pathname.replace(/\.html$/, "")];
  const checkoutId = new URLSearchParams(location.search).get("session_id");
  if (completion && checkoutId && sessionStorage.getItem(completion) !== checkoutId) {
    sessionStorage.setItem(completion, checkoutId);
    gtag("event", completion);
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
})();
