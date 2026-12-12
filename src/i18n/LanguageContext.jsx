import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { weddingConfig } from "../config/wedding.config";
import { ui } from "./ui";

/**
 * Bilingual support (Vietnamese / English).
 *
 * Any text in wedding.config.js can be a plain string (same in both
 * languages) or an object like { en: "Venue", vi: "Địa điểm" }.
 * useConfig() returns the config with every such pair resolved to the
 * current language, so components just read strings as before.
 */
export const LANGS = ["vi", "en"];
const STORAGE_KEY = "wedding-lang";

const isPair = (v) =>
  v !== null &&
  typeof v === "object" &&
  !Array.isArray(v) &&
  Object.keys(v).length > 0 &&
  Object.keys(v).every((k) => LANGS.includes(k));

/** Deep-resolve every { en, vi } pair in `value` to `lang`. */
export function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (isPair(value)) return value[lang] ?? value.en ?? value.vi;
  if (value !== null && typeof value === "object" && value.constructor === Object) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, localize(v, lang)]),
    );
  }
  return value;
}

/**
 * Language for the visitor's country, or null if the country is unknown.
 * The country comes from <html data-country="..">, set by the Cloudflare
 * Worker (worker/index.js) from the visitor's IP.
 */
function geoLang() {
  const country = document.documentElement.dataset.country;
  if (!country) return null;
  const { countries = {}, fallback = "en" } = weddingConfig.language?.geo ?? {};
  const lang = countries[country] ?? fallback;
  return LANGS.includes(lang) ? lang : null;
}

function browserLang() {
  return (navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en";
}

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* storage unavailable */
  }
  const pref = weddingConfig.language?.default ?? "auto";
  if (LANGS.includes(pref)) return pref; // "vi" / "en": fixed
  if (pref === "geo") return geoLang() ?? browserLang();
  return browserLang(); // "auto"
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggle = useCallback(
    () => setLang(lang === "vi" ? "en" : "vi"),
    [lang, setLang],
  );

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const config = localize(weddingConfig, lang);
    /** UI label lookup with {placeholder} interpolation. */
    const t = (key, vars = {}) => {
      const entry = ui[key];
      const str = entry ? (entry[lang] ?? entry.en) : key;
      return str.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
    };
    return { lang, setLang, toggle, config, t };
  }, [lang, setLang, toggle]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}

/** The wedding config, resolved to the current language. */
export const useConfig = () => useLanguage().config;

/** Translator for fixed UI labels (see ./ui.js). */
export const useT = () => useLanguage().t;
