import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useConfig, useT } from "../i18n/LanguageContext";
import WaxSeal from "./WaxSeal";
import Botanical from "./ornaments/Botanical";

/**
 * CURTAIN OPENING
 * Two halves slide apart. The seal never breaks: it is attached to the
 * inner edge of the right half and leaves the screen with it.
 */
const SLIDE_MS = 2500; // change this to open faster or slower

export default function EnvelopeIntro({ onUnseal, onComplete }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const duration = reduce ? 10 : SLIDE_MS;
  const config = useConfig();
  const t = useT();
  const { intro } = config;

  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => onComplete?.(), duration);
    return () => clearTimeout(id);
  }, [open, duration, onComplete]);

  const unseal = () => {
    if (open) return;
    onUnseal?.();
    setOpen(true);
  };

  const slide = (to) => ({
    transform: open ? `translateX(${to})` : "translateX(0)",
    transition: `transform ${duration}ms ease-in-out`,
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-1/2" style={slide("-100%")}>
        <div className="paper-noise relative h-full w-full overflow-hidden bg-wine-deep"></div>
      </div>

      {/* The extra 104px carries the overhanging half of the seal off screen */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 shadow-[-6px_0_20px_rgba(0,0,0,.45)]"
        style={slide("calc(100% + 104px)")}
      >
        <div className="paper-noise relative h-full w-full overflow-hidden bg-wine-deep"></div>

        <button
          type="button"
          onClick={unseal}
          disabled={open}
          aria-label={t("openInvitation")}
          className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-offset-8"
        >
          <WaxSeal className="h-36 w-36" />
        </button>
      </div>

      <p
        className="pointer-events-none absolute inset-x-0 top-[calc(50%+5.5rem)] text-center font-script text-3xl text-gold-light transition-opacity duration-300"
        style={{ opacity: open ? 0 : 1 }}
        aria-hidden="true"
      >
        {intro.tapLabel}
      </p>
    </div>
  );
}
