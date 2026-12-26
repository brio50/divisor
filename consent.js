// Asks before Google Analytics loads: nothing is requested from Google, and no analytics cookie is set, until the
// visitor accepts. The choice is kept in the browser. A link marked data-cookie-choices opens the banner again.
//
//   <script defer src="consent.js" data-analytics="G-XXXXXXXXXX" data-privacy="legal.html"></script>
//
// data-analytics is the site's Google Analytics ID; data-privacy, which is optional, is its privacy statement.
(function () {
  const { analytics, privacy } = document.currentScript.dataset;
  const key = "analytics-consent-" + analytics;
  let banner;

  function savedChoice() {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function loadAnalytics() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", analytics);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + analytics;
    document.head.append(script);
  }

  // Google Analytics may set its cookies on the site's own name or on a parent of it, so each is tried.
  function deleteCookies() {
    const parts = location.hostname.split(".");
    const domains = parts.map((_, i) => "; domain=" + parts.slice(i).join("."));
    for (const name of ["_ga", "_ga_" + analytics.replace("G-", "")]) {
      for (const domain of ["", ...domains]) {
        document.cookie = name + "=; path=/; max-age=0" + domain;
      }
    }
  }

  function choose(choice) {
    const before = savedChoice();
    try { localStorage.setItem(key, choice); } catch { /* not remembered: the banner asks again next time */ }
    banner.remove();
    if (choice === "accepted" && !window.gtag) loadAnalytics();
    if (choice === "declined") {
      window["ga-disable-" + analytics] = true; // Google's own off switch, for a page where it already runs
      deleteCookies();
      if (before === "accepted") location.reload();
    }
  }

  function showBanner() {
    if (banner?.isConnected) return;
    banner = document.createElement("section");
    banner.className = "consent-banner";
    banner.setAttribute("aria-label", "Cookie choices");
    banner.innerHTML = `
      <style>
        .consent-banner { position: fixed; inset: auto 0 0 0; z-index: 2000; display: flex; flex-wrap: wrap;
          align-items: center; justify-content: center; gap: 12px 24px; padding: 16px 20px; background: #1c1c1e;
          color: #fff; border-top: 1px solid #55555a; font: 15px/1.5 system-ui, sans-serif; text-align: left; }
        .consent-banner p { margin: 0; max-width: 560px; color: inherit; font: inherit; }
        .consent-banner a { color: #fff; text-decoration: underline; }
        .consent-banner div { display: flex; gap: 12px; }
        .consent-banner button { min-width: 104px; padding: 9px 18px; border: 1px solid #fff; border-radius: 6px;
          background: #fff; color: #1c1c1e; font: inherit; font-weight: 600; cursor: pointer; }
        .consent-banner button:focus-visible { outline: 3px solid #7ab8ff; outline-offset: 2px; }
      </style>
      <p>May this site use Google Analytics to count visits? It sets cookies and sends usage data to Google.
        <a class="consent-privacy">See Privacy Policy</a></p>
      <div><button type="button" value="declined">Decline</button><button type="button" value="accepted">Accept</button></div>`;
    const link = banner.querySelector(".consent-privacy");
    if (privacy) link.href = privacy;
    else link.remove();
    banner.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => choose(button.value));
    });
    document.body.append(banner);
  }

  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-cookie-choices]")) return;
    event.preventDefault();
    showBanner();
    banner.querySelector("button").focus();
  });

  if (savedChoice() === "accepted") loadAnalytics();
  else if (savedChoice() !== "declined") showBanner();
})();
