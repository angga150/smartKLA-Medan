import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import idTranslations from "./locales/id.json";
import enTranslations from "./locales/en.json";
import msTranslations from "./locales/ms.json";

const resources = {
  id: {
    translation: idTranslations,
  },
  en: {
    translation: enTranslations,
  },
  ms: {
    translation: msTranslations,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "id",
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
