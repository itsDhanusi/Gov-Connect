let currentLang = localStorage.getItem("govconnect_lang") || "en";

function applyLanguage() {
  document.documentElement.lang = currentLang === "ta" ? "ta" : "en";

  document.querySelectorAll("[data-en]").forEach((el) => {
    const text = el.getAttribute(`data-${currentLang}`);
    if (text) el.textContent = text;
  });

  document.querySelectorAll("[data-en-placeholder]").forEach((el) => {
    const ph = el.getAttribute(`data-${currentLang}-placeholder`);
    if (ph) el.placeholder = ph;
  });

  const btn = document.getElementById("langToggle");
  if (btn) {
    btn.textContent = currentLang === "en" ? "தமிழ்" : "English";
  }
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "ta" : "en";
  localStorage.setItem("govconnect_lang", currentLang);
  applyLanguage();

  if (typeof renderSchemes === "function") renderSchemes();
  if (typeof renderSchemeDetails === "function") renderSchemeDetails();

  const elResults = document.getElementById("eligibilityResults");
  if (typeof checkEligibility === "function" && elResults?.dataset.hasResults === "true") {
    checkEligibility(new Event("submit"));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage();
  const btn = document.getElementById("langToggle");
  if (btn) btn.addEventListener("click", toggleLanguage);
});