import { motion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";

/**
 * Fixed VI / EN switch, stacked just above the music button.
 * Visible from the envelope onward so guests can pick a language first.
 */
export default function LanguageToggle() {
  const { lang, toggle, t } = useLanguage();

  return (
    <motion.button
      type="button"
      onClick={toggle}
      aria-label={t("switchLanguage")}
      title={t("switchLanguage")}
      className="fixed right-4 bottom-[13.75rem] z-[55] flex h-12 w-12 items-center justify-center gap-[3px] rounded-full border border-gold/60 bg-wine-deep/80 text-[11px] font-semibold tracking-wider shadow-lg backdrop-blur-md transition-transform hover:scale-105"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {["vi", "en"].map((code, i) => (
        <span key={code} className="flex items-center gap-[3px]">
          {i > 0 && <span className="text-gold/40">/</span>}
          <span
            className={`uppercase transition-colors duration-300 ${
              lang === code ? "text-gold-light" : "text-gold/40"
            }`}
          >
            {code}
          </span>
        </span>
      ))}
    </motion.button>
  );
}
