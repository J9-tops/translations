import { t, type Dictionary } from "intlayer";

const landingContent = {
  key: "landing-page",
  content: {
    heroSection: {
      title: t({ en: "Welcome to Our Websiw", fr: "Bienvenue sur notre site Web" }),
      subtitle: t({
        en: "This is the hero section description.",
        fr: "Ceci est la description de la section héros.",
      }),
    },
    featuresSection: {
      title: t({
        en: "Our Features",
        fr: "Nos Fonctionnalités",
      }),
      description: t({
        en: "Start your journey with us today.",
        fr: "Commencez votre voyage avec nous aujourd'hui.",
      }),
    },
  },
} satisfies Dictionary;

export default landingContent;
