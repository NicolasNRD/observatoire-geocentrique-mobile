const LANG = {
  fr: {
    title: "Observatoire géocentrique",
    subtitle: "UTC réel – jour / nuit",
    fullscreen: "⛶ Plein écran",
    earth: "Terre",
    longitude: "Longitude"
  },
  en: {
    title: "Geocentric Observatory",
    subtitle: "Real UTC – day / night",
    fullscreen: "⛶ Fullscreen",
    earth: "Earth",
    longitude: "Longitude"
  }
};

function getLang() {
  return localStorage.getItem("lang")
    || navigator.language.slice(0,2)
    || "fr";
}

function t(key) {
  const lang = getLang();
  return (LANG[lang] && LANG[lang][key]) || LANG.fr[key] || key;
}

function setLang(lang) {
  localStorage.setItem("lang", lang);
  location.reload();
}
