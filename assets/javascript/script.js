"use strict";

const sections = Array.from(document.querySelectorAll(".content section"));
const languageLinks = Array.from(document.querySelectorAll(".buttons a"));

function showLanguage() {
  const requested = window.location.hash.slice(1);
  const language = sections.some((section) => section.id === requested)
    ? requested
    : "english";
  for (const section of sections) {
    section.hidden = section.id !== language;
  }
  for (const link of languageLinks) {
    if (link.hash === "#" + language) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", showLanguage);
showLanguage();
