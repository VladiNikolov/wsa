document.addEventListener("DOMContentLoaded", () => {

  I18N.setLang(I18N.getSavedLang());
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => I18N.setLang(btn.dataset.lang));
  });

  THEME.apply(THEME.getSaved());
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", THEME.toggle);
});
