// Navigation
(function () {
  const nav = document.querySelector('.main-nav');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('primary-nav');

  if (!nav || !toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Optional: close menu when a link is clicked (nice on mobile)
  menu.addEventListener('click', (e) => {
    if (e.target.tagName.toLowerCase() === 'a') {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();

// Highlight current page in nav
(function () {
  const links = document.querySelectorAll('.main-nav__list a');
  if (!links.length) return;

  const currentPath = window.location.pathname.replace(/\/+$/, '');
  const currentFile = currentPath.split('/').pop() || 'index.html';

  links.forEach((link) => {
    const linkPath = link.getAttribute('href').replace(/\/+$/, '');
    const linkFile = linkPath.split('/').pop() || 'index.html';

    if (linkFile === currentFile) {
      link.setAttribute('aria-current', 'page');
    }
  });
})();

// Contact form
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const formNote = document.getElementById("form-note");

  if (!contactForm || !formNote) return;

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const hp = contactForm.querySelector('input[name="company"]');
    if (hp && hp.value.trim() !== "") return; // spam
    formNote.textContent = "Sending…";

    try {
      const formData = new FormData(contactForm);

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      formNote.textContent =
        "Thank you for reaching out — we’ll be in touch as soon as we can.";
      contactForm.reset();
    } catch (error) {
      formNote.textContent =
        "Something went wrong. Please try again in a moment.";
    }
  });
});

// Theme tooltips (Submissions page)
(function () {
  const items = document.querySelectorAll('.theme-item');
  if (!items.length) return;

  function closeAll(exceptId = null) {
    items.forEach((item) => {
      const btn = item.querySelector('.tip-btn');
      const tip = item.querySelector('.tip');
      if (!btn || !tip) return;
      if (exceptId && tip.id === exceptId) return;
      btn.setAttribute('aria-expanded', 'false');
      tip.hidden = true;
    });
  }

  items.forEach((item) => {
    const btn = item.querySelector('.tip-btn');
    const tip = item.querySelector('.tip');
    if (!btn || !tip) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAll(tip.id);
      btn.setAttribute('aria-expanded', String(!isOpen));
      tip.hidden = isOpen;
    });
  });

  document.addEventListener('click', () => closeAll());
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
})();

/* =========================================
   I & C COOKIE / ANALYTICS CONSENT
   ========================================= */

const IC_CONSENT_KEY = "ic_analytics_consent";
const IC_GA_ID = "G-WZZSZN965";


/* ---------- GOOGLE ANALYTICS ---------- */

function loadGoogleAnalytics() {
    // Prevent Analytics from being loaded more than once.
    if (window.icAnalyticsLoaded) {
        return;
    }

    window.icAnalyticsLoaded = true;

    // Create Google's gtag.js script.
    const script = document.createElement("script");
    script.async = true;
    script.src =
        "https://www.googletagmanager.com/gtag/js?id=" +
        encodeURIComponent(IC_GA_ID);

    document.head.appendChild(script);

    // Set up Google's data layer.
    window.dataLayer = window.dataLayer || [];

    window.gtag = function () {
        window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());
    window.gtag("config", IC_GA_ID);
}


/* ---------- CONSENT STORAGE ---------- */

function getAnalyticsConsent() {
    return localStorage.getItem(IC_CONSENT_KEY);
}

function acceptAnalytics() {
    localStorage.setItem(IC_CONSENT_KEY, "accepted");
    window["ga-disable-" + IC_GA_ID] = false;

    hideCookieBanner();
    loadGoogleAnalytics();
}

function rejectAnalytics() {
    localStorage.setItem(IC_CONSENT_KEY, "rejected");
    window["ga-disable-" + IC_GA_ID] = true;

    hideCookieBanner();
}


/* ---------- COOKIE BANNER ---------- */
function createCookieBanner() {
    const banner = document.createElement("div");
    banner.id = "cookie-consent-banner";
    banner.hidden = true;

    banner.innerHTML = `
        <p>
            We use necessary cookies to operate our site and store.
            With your permission, we also use Google Analytics
            to understand how visitors use our website.
        </p>

        <button id="accept-analytics" type="button">
            Accept Analytics
        </button>

        <button id="reject-analytics" type="button">
            Reject Analytics
        </button>
    `;

    document.body.appendChild(banner);
}

function showCookieBanner() {
    const banner = document.getElementById("cookie-consent-banner");

    if (banner) {
        banner.hidden = false;
    }
}

function hideCookieBanner() {
    const banner = document.getElementById("cookie-consent-banner");

    if (banner) {
        banner.hidden = true;
    }
}


/* ---------- COOKIE SETTINGS ---------- */

function openCookieSettings() {
    showCookieBanner();
}


/* ---------- INITIALIZE ---------- */

document.addEventListener("DOMContentLoaded", function () {
      createCookieBanner();
    const consent = getAnalyticsConsent();

    if (consent === "accepted") {
        loadGoogleAnalytics();
    } else if (consent !== "rejected") {
        showCookieBanner();
    }

    // Accept button
    const acceptButton =
        document.getElementById("accept-analytics");

    if (acceptButton) {
        acceptButton.addEventListener(
            "click",
            acceptAnalytics
        );
    }

    // Reject button
    const rejectButton =
        document.getElementById("reject-analytics");

    if (rejectButton) {
        rejectButton.addEventListener(
            "click",
            rejectAnalytics
        );
    }

    // Cookie Settings link/button
    const settingsButton =
        document.getElementById("cookie-settings");

    if (settingsButton) {
        settingsButton.addEventListener(
            "click",
            function (event) {
                event.preventDefault();
                openCookieSettings();
            }
        );
    }
});