// Paste the App Store link here once Snapdust is live, e.g.
// "https://apps.apple.com/app/snapdust/id1234567890". Every store button on every page updates.
const APP_STORE_URL = "";

const apple = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.3.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.4zM13.9 5.4c.7-.9 1.2-2 1-3.2-1 .1-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.4-.6 3.1-1.5z"/></svg>';
const live = APP_STORE_URL !== "";

document.querySelectorAll("[data-store]").forEach((el) => {
  el.classList.add("store");
  if (el.dataset.store === "sm") el.classList.add("sm");
  const small = live ? el.dataset.live : el.dataset.soon;
  el.innerHTML = apple + "<span><small>" + small + "</small><b>App Store</b></span>";
  if (live) { el.href = APP_STORE_URL; el.rel = "noopener"; }
  else { el.removeAttribute("href"); el.setAttribute("aria-disabled", "true"); }
});

// Close the language and menu pop-ups when tapping elsewhere.
document.addEventListener("click", (e) => {
  document.querySelectorAll("details.pop[open]").forEach((d) => { if (!d.contains(e.target)) d.open = false; });
});

const header = document.querySelector(".top");
if (header) addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });
