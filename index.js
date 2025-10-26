(function () {
  const menuToggle = document.getElementById("menu-toggle");
  const overlay = document.getElementById("overlay");
  const sidebar = document.getElementById("sidebar");
  if (!menuToggle || !overlay || !sidebar) return;

  const mq = window.matchMedia("(max-width: 900px)");

  function isMobile() {
    return mq.matches;
  }

  function setA11y(expanded) {
    menuToggle.setAttribute("aria-expanded", String(Boolean(expanded)));
    sidebar.setAttribute("aria-hidden", String(!expanded));
    overlay.setAttribute("aria-hidden", String(!expanded));
  }

  function openMobile() {
    document.body.classList.add("sidebar-open");
    setA11y(true);
  }

  function closeMobile() {
    document.body.classList.remove("sidebar-open");
    setA11y(false);
  }

  function toggle() {
    if (isMobile()) {
      if (document.body.classList.contains("sidebar-open")) closeMobile();
      else openMobile();
    } else {
      document.body.classList.toggle("sidebar-collapsed");
      const collapsed = document.body.classList.contains("sidebar-collapsed");

      setA11y(!collapsed);
    }
  }

  menuToggle.addEventListener("click", toggle);
  overlay.addEventListener("click", closeMobile);

  window.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      document.body.classList.contains("sidebar-open")
    ) {
      closeMobile();
      menuToggle.focus();
    }
  });

  function handleResize(e) {
    if (!isMobile()) {
      document.body.classList.remove("sidebar-open");
      setA11y(!document.body.classList.contains("sidebar-collapsed"));
    } else {
      setA11y(document.body.classList.contains("sidebar-open"));
    }
  }

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", handleResize);
  } else if (typeof mq.addListener === "function") {
    mq.addListener(handleResize);
  }

  handleResize();
})();
