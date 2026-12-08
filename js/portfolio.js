document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("copyright-year");
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.getElementById("portfolioNav");
  if (nav && window.bootstrap) {
    nav.querySelectorAll("a.nav-link, a.btn").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 992) {
          const collapse = bootstrap.Collapse.getInstance(nav);
          if (collapse) collapse.hide();
        }
      });
    });
  }
});