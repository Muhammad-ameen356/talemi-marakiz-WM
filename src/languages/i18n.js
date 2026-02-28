import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import english from "./english.json";
import urdu from "./urdu.json";

i18next.use(initReactI18next).init({
  compatibilityJSON: "v3",
  lng: "ur",
  resources: {
    en: english,
    ur: urdu,
  },
  react: {
    useSuspense: false,
  },
});

export default i18next;
