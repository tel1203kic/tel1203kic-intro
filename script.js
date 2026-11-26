const toggle = document.querySelector(".language-toggle");
const root = document.documentElement;

function setLanguage(language) {
  const isEnglish = language === "en";
  root.lang = isEnglish ? "en" : "ja";
  document.querySelectorAll("[data-ja][data-en]").forEach((element) => {
    element.textContent = isEnglish ? element.dataset.en : element.dataset.ja;
  });

  toggle.setAttribute(
    "aria-label",
    isEnglish ? "日本語版を表示" : "英語版を表示",
  );
  toggle.querySelectorAll("span")[0].style.opacity = isEnglish ? "0.55" : "1";
  toggle.querySelectorAll("span")[2].style.opacity = isEnglish ? "1" : "0.55";
  localStorage.setItem("preferred-language", language);
  document.title = isEnglish
    ? "Teruaki Yokoyama | Educator & Program Director"
    : "Teruaki Yokoyama | 横山照明";
}

toggle.addEventListener("click", () => {
  setLanguage(root.lang === "ja" ? "en" : "ja");
});

const savedLanguage = localStorage.getItem("preferred-language");
setLanguage(savedLanguage === "en" ? "en" : "ja");
document.querySelector("#year").textContent = new Date().getFullYear();
