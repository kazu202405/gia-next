(() => {
  const header = document.querySelector(".site-header");
  const toggle = header.querySelector(".mobile-menu-toggle");
  const nav = header.querySelector("nav");
  const narrow = matchMedia("(max-width:1023px)");
  function close(returnFocus = false) {
    header.classList.remove("menu-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "メニューを開く");
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("menu-open")) close(true);
  });
  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) close();
  });
  narrow.addEventListener("change", () => close());
})();
