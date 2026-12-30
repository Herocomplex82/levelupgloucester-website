// Google Analytics: counts visits, finished donations and finished registrations.
// Privacy rules (privacy.html describes them, so change both together):
// - runs only on the live site, never on previews
// - page addresses go out without their query string, so checkout ids never leave;
//   only utm_ campaign labels are kept
// - no form contents, and advertising features stay off
(function () {
  const MEASUREMENT_ID = "G-K83D5QED08";
  const LIVE_HOSTS = ["www.levelupgloucester.org", "levelupgloucester.org"];
  const COMPLETIONS = { "/donate-success": "donation_complete", "/register-success": "registration_complete" };

  if (!LIVE_HOSTS.includes(location.hostname)) return;

  function cleanUrl(address) {
    if (!address) return "";
    const url = new URL(address);
    const campaign = new URLSearchParams([...url.searchParams].filter(([name]) => name.startsWith("utm_")));
    return url.origin + url.pathname + (campaign.size ? `?${campaign}` : "");
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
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
