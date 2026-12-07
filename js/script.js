const menuButton = document.querySelector(".menu-toggle");
const navigationLinks = document.querySelector(".nav-links");

if (menuButton && navigationLinks) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigationLinks.classList.toggle("open");
  });

  navigationLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigationLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}
