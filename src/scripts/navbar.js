export function initNavbar() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const closeBtn = document.getElementById("mobile-drawer-close");
  const backdrop = document.getElementById("mobile-backdrop");
  const drawer = document.getElementById("mobile-drawer");
  const menuIconOpen = document.getElementById("menu-icon-open");
  const menuIconClose = document.getElementById("menu-icon-close");

  if (!toggle || !closeBtn || !backdrop || !drawer) {
    return;
  }

  let isOpen = false;

  function setOpen(open) {
    isOpen = open;

    drawer.classList.toggle("translate-x-full", !open);
    drawer.setAttribute("aria-hidden", String(!open));

    backdrop.classList.toggle("opacity-0", !open);
    backdrop.classList.toggle("pointer-events-none", !open);

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuIconOpen.classList.toggle("hidden", open);
    menuIconClose.classList.toggle("hidden", !open);

    document.body.classList.toggle("overflow-hidden", open);
  }

  toggle.addEventListener("click", () => setOpen(!isOpen));
  closeBtn.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      setOpen(false);
    }
  });

  document.querySelectorAll(".mobile-drawer-link").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.querySelectorAll(".mobile-accordion-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      btn
        .querySelector(".mobile-chevron")
        .classList.toggle("rotate-180", !expanded);
      btn.nextElementSibling.classList.toggle("grid-rows-[0fr]", expanded);
      btn.nextElementSibling.classList.toggle("grid-rows-[1fr]", !expanded);
    });
  });

  const desktopToggles = document.querySelectorAll(".desktop-nav-toggle");

  function closeDesktopMenus(except = null) {
    desktopToggles.forEach((btn) => {
      if (btn === except) {
        return;
      }
      btn.setAttribute("aria-expanded", "false");
      btn.querySelector("svg")?.classList.remove("rotate-180");
      btn.nextElementSibling?.classList.remove("grid-rows-[1fr]");
      btn.nextElementSibling?.classList.add("grid-rows-[0fr]");
    });
  }

  desktopToggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const expanded = btn.getAttribute("aria-expanded") === "true";
      closeDesktopMenus(btn);
      btn.setAttribute("aria-expanded", String(!expanded));
      btn.querySelector("svg")?.classList.toggle("rotate-180", !expanded);
      btn.nextElementSibling?.classList.toggle("grid-rows-[0fr]", expanded);
      btn.nextElementSibling?.classList.toggle("grid-rows-[1fr]", !expanded);
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".desktop-nav-toggle")) {
      closeDesktopMenus();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDesktopMenus();
    }
  });
}