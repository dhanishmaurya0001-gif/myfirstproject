const translations = {
  en: {
    title: "Welcome",
    desc: "This is a multi-language website example."
  },
  hi: {
    title: "स्वागत है",
    desc: "यह एक बहुभाषी वेबसाइट का उदाहरण है।"
  },
  fr: {
    title: "Bienvenue",
    desc: "Ceci est un exemple de site multilingue."
  }
};

const select = document.getElementById("language-select");
const title = document.getElementById("title");
const desc = document.getElementById("desc");

select.addEventListener("change", () => {
  const lang = select.value;
  title.textContent = translations[lang].title;
  desc.textContent = translations[lang].desc;
});
