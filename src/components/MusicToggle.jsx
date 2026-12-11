import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useT } from "../i18n/LanguageContext";

/** Fixed music button. Pulses and shows moving bars while playing. */
export default function MusicToggle({ playing, onToggle, visible }) {
  const reduce = useReducedMotion();
  const t = useT();
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onToggle}
          aria-pressed={playing}
          aria-label={t(playing ? "muteMusic" : "playMusic")}
          className="fixed right-4 bottom-[max(10rem,env(safe-area-inset-top))] z-[55] flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-wine-deep/80 text-gold-light shadow-lg backdrop-blur-md transition-transform hover:scale-105"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5 }}
        >
          {playing && !reduce && (
            <motion.span
              className="absolute inset-0 rounded-full border border-gold/60"
              animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              aria-hidden="true"
            />
          )}
          {playing ? (
            <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
              {[0, 1, 2, 3].map((i) => (
                <motion.span
                  key={i}
                  className="w-[2px] rounded-full bg-gold-light"
                  animate={
                    reduce ? { height: 10 } : { height: [4, 14, 6, 12, 4] }
                  }
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </span>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M9 18 V5 L19 3 V16" />
              <circle cx="6.5" cy="18" r="2.5" />
              <circle cx="16.5" cy="16" r="2.5" />
              <path d="M3 3 L21 21" opacity="0.8" />
            </svg>
          )}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
