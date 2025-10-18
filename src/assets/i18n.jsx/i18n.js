import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import uz from "../Lokales/uz.json";
import ru from "../Lokales/ru.json";
import en from "../Lokales/en.json";

i18n.use(initReactI18next).init({
  resources: {
    uz: { translation: uz },
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: "uz",          
  fallbackLng: "uz", 
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';

// import translationUz from './locales/uz/translation.json';
// import translationRu from './locales/ru/translation.json';
// import translationEn from './locales/en/translation.json';

// const resources = {
//   uz: { translation: translationUz },
//   ru: { translation: translationRu },
//   en: { translation: translationEn }
// };

// i18n
//   .use(initReactI18next)
//   .init({
//     resources,
//     lng: 'uz',
//     fallbackLng: 'uz',
//     interpolation: {
//       escapeValue: false
//     }
//   });

// export default i18n;

