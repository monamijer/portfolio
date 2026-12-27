export function initMobileNav() {
  const burger = document.getElementById("navBurger");

  const navLinks = document.getElementById("navLinks");

  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = burger.classList.toggle("open");

      navLinks.classList.toggle("open", open);

      burger.setAttribute("aria-expanded", open);
    });

    /*
     * Close the mobile navigation when a link is clicked.
     */
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        burger.classList.remove("open");
        navLinks.classList.remove("open");

        burger.setAttribute("aria-expanded", false);
      }
    });
  }
}
