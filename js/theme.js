const THEME = (function () {
  const STORAGE_KEY = "cv-theme";

  function apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.querySelector("#theme-toggle i");
    if (icon) {
      icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {

    }
  }

  function getSaved() {
    try {
      return (
        localStorage.getItem(STORAGE_KEY) ||
        (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      );
    } catch (e) {
      return "light";
    }
  }

  function toggle() {
    const current = document.documentElement.getAttribute("data-theme");
    apply(current === "dark" ? "light" : "dark");
  }

  return { apply, getSaved, toggle };
})();
