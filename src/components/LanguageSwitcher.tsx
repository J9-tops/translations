import { useLocale } from "react-intlayer";
import { Locales } from "intlayer";

export const LanguageSwitcher = () => {
  const { setLocale, locale } = useLocale();

  return (
    <button 
      onClick={() => setLocale(locale === Locales.ENGLISH ? Locales.FRENCH : Locales.ENGLISH)}
      style={{
        position: 'fixed',
        top: '1rem',
        right: '1rem',
        zIndex: 1000,
        padding: '0.5rem 1rem',
        borderRadius: '0.5rem',
        cursor: 'pointer'
      }}
    >
      {locale === Locales.ENGLISH ? 'FR' : 'EN'}
    </button>
  );
};
