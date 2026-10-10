// Builds the email link at runtime so the raw HTML never contains the
// full address as plain text — a basic defense against scraper bots
// that regex-scan static HTML for "@" patterns. Anyone with JS enabled
// (i.e. everyone browsing normally) sees and can click it exactly as
// a normal mailto link.
(function () {
  var user = "jesusmena.IT";
  var domain = "proton.me";
  var el = document.getElementById("email-link");
  if (!el) return;
  var address = user + "@" + domain;
  el.textContent = address;
  el.setAttribute("href", "mailto:" + address);
})();

// Mobile side-drawer: sidebar slides in from the left when the menu
// button is tapped (narrow-width layouts only — see CSS). Closes on
// backdrop click or Escape.
(function () {
  var toggle = document.getElementById("mobile-menu-toggle");
  var sidebar = document.getElementById("site-sidebar");
  var backdrop = document.getElementById("sidebar-backdrop");
  if (!toggle || !sidebar || !backdrop) return;

  function openMenu() {
    sidebar.classList.remove("mobile-closed");
    backdrop.classList.add("visible");
    toggle.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
      sidebar.classList.add("mobile-closed");
      backdrop.classList.remove("visible");
      toggle.setAttribute("aria-expanded", "false");
  }

  toggle.addEventListener("click", function () {
      if (sidebar.classList.contains("mobile-closed")) {
          openMenu();
      } else {
          closeMenu();
      }
  });
  backdrop.addEventListener("click", closeMenu);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });


  // Sync sidebar state on resize
  window.addEventListener("resize", function () {
      if (window.innerWidth > 860) {
          // Desktop: remove all mobile state
          sidebar.classList.remove("mobile-closed");
          backdrop.classList.remove("visible");
          toggle.setAttribute("aria-expanded", "true");
      } else {
          // Mobile: if not explicitly closed, ensure it's open
          if (!sidebar.classList.contains("mobile-closed")) {
              backdrop.classList.add("visible");
              toggle.setAttribute("aria-expanded", "true");
          }
      }
  });
})();
