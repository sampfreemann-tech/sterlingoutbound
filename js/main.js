// Sterling Outbound: the phone menu, the two examples, the call-booking window and the cost sum.
// Every page works without this file.

(function menu() {
  const button = document.querySelector(".menu-btn");
  const nav = document.getElementById("menu");
  if (!button || !nav) return;
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Close" : "Menu";
  });
  // "Prices" is further down the home page, so the menu has to close when it's pressed there.
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && nav.classList.contains("open")) button.click();
  });
})();

// The cleaning and painting examples. Without this file both are shown, one under the other.
(function examples() {
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const panelOf = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
  const pick = (chosen) => tabs.forEach((tab) => {
    const on = tab === chosen;
    tab.setAttribute("aria-selected", String(on));
    tab.tabIndex = on ? 0 : -1;
    panelOf(tab).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    panelOf(tab).setAttribute("role", "tabpanel");
    panelOf(tab).setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", () => pick(tab));
    tab.addEventListener("keydown", (event) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
      if (!move) return;
      const next = tabs[(i + move + tabs.length) % tabs.length];
      pick(next);
      next.focus();
    });
  });
  if (tabs.length) pick(tabs[0]);
})();

// Calendly is only loaded when someone presses the button. If it can't load,
// the link still opens the booking page.
(function bookCall() {
  const LOOK = "?hide_event_type_details=1&background_color=ffffff&text_color=0f1f2e&primary_color=1b7a43";
  const WIDGET = "https://assets.calendly.com/assets/external/widget";
  document.querySelectorAll("a[data-book-call]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const show = () => window.Calendly.initPopupWidget({ url: link.href + LOOK });
      if (window.Calendly) return show();
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = WIDGET + ".css";
      const script = document.createElement("script");
      script.src = WIDGET + ".js";
      script.onload = show;
      script.onerror = () => { window.location.href = link.href; };
      document.head.append(css, script);
    });
  });
})();

// "What would a contract cost you?" uses the visitor's own numbers and our price.
(function costSum() {
  const form = document.getElementById("cost-sum");
  if (!form) return;
  const PRICE = 150;
  const pounds = (n) => "£" + Math.round(n).toLocaleString("en-GB");
  const out = form.querySelector("output");
  const update = () => {
    const visits = Math.round(Number(form.elements.visits.value));
    const worth = Number(form.elements.worth.value);
    if (!(visits >= 1) || !(worth > 0)) {
      out.textContent = "Fill in both boxes to see the sum.";
      return;
    }
    out.textContent = (visits === 1 ? "If you win every one" : "If you win 1 in every " + visits) +
      ", you'd pay us about " + pounds(visits * PRICE) + " for a contract worth " + pounds(worth) + " a year.";
  };
  form.addEventListener("input", update);
  form.addEventListener("submit", (event) => event.preventDefault());
  update();
})();
