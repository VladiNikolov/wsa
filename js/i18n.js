const I18N = (function () {
  const CACHE = {};
  const STORAGE_KEY = "cv-lang";
  const DEFAULT_LANG = "bg";

  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  async function loadDict(lang) {
    if (CACHE[lang]) return CACHE[lang];
    const res = await fetch(`lang/${lang}.json`);
    if (!res.ok) throw new Error(`Неуспешно зареждане на lang/${lang}.json`);
    const dict = await res.json();
    CACHE[lang] = dict;
    return dict;
  }

  function applyDict(dict, lang) {
    document.documentElement.lang = lang;

    if (dict.meta && dict.meta.title) {
      document.title = dict.meta.title;
      const titleEl = document.getElementById("page-title");
      if (titleEl) titleEl.textContent = dict.meta.title;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getByPath(dict, el.getAttribute("data-i18n"));
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-list]").forEach((container) => {
      const values = getByPath(dict, container.getAttribute("data-i18n-list"));
      if (!Array.isArray(values)) return;
      const items = container.children;
      values.forEach((text, i) => {
        if (items[i]) items[i].textContent = text;
      });
    });
  }

  async function setLang(lang) {
    const dict = await loadDict(lang);
    applyDict(dict, lang);

    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  return { setLang, getSavedLang };
})();
