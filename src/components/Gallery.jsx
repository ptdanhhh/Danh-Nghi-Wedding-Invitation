import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useConfig, useT } from "../i18n/LanguageContext";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Crest from "./ornaments/Crest";

/** Placeholder shown until the buyer adds a real photo. */
function PhotoPlaceholder({ caption }) {
  const config = useConfig();
  return (
    <div className="paper-noise absolute inset-0 flex flex-col items-center justify-center bg-wine text-center">
      <Crest
        initials={config.couple.initials}
        className="relative w-12 opacity-80"
      />
      <p className="relative mt-3 px-3 font-script text-2xl text-gold-light">
        {caption}
      </p>
    </div>
  );
}

// Varied tile shapes for an editorial rhythm (repeats every 6 photos)
const SHAPES = ["row-span-2", "", "", "row-span-2", "", ""];

// Lightbox photo transitions; `d` is the swipe direction (-1 prev, 1 next, 0 open)
const slideVariants = {
  enter: (d) => ({ opacity: 0, scale: 0.96, x: d * 80 }),
  center: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.4 } },
  exit: (d) => ({ opacity: 0, x: d * -80, transition: { duration: 0.25 } }),
};

export default function Gallery() {
  const { gallery } = useConfig();
  const t = useT();
  const images = gallery.images;
  const [active, setActive] = useState(null);
  const [dir, setDir] = useState(0); // -1 prev, 1 next: which side the new photo enters from

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (d) => {
      setDir(d);
      setActive((i) => (i + d + images.length) % images.length);
    },
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  // Warm the browser cache with the neighbouring full-size photos so
  // swiping/arrowing in the lightbox shows them instantly.
  useEffect(() => {
    if (active === null) return;
    [1, -1].forEach((d) => {
      const src = images[(active + d + images.length) % images.length].src;
      if (src) new Image().src = src;
    });
  }, [active, images]);

  return (
    <section id="gallery" className="bg-ivory px-4 py-24 sm:py-32">
      <SectionTitle script={gallery.script} title={gallery.title} />
      <Reveal>
        <p className="-mt-8 mb-8 text-center text-sm italic text-wine/60 sm:-mt-10 sm:mb-10">
          {t("galleryHint")}
        </p>
      </Reveal>
      <div className="mx-auto grid max-w-5xl auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <Reveal
            key={i}
            delay={(i % 3) * 0.1}
            className={SHAPES[i % SHAPES.length]}
          >
            <button
              type="button"
              onClick={() => {
                setDir(0);
                setActive(i);
              }}
              className="group relative block h-full w-full overflow-hidden border border-gold/40 p-1.5"
              aria-label={t("openPhoto", { alt: img.alt })}
            >
              <div className="relative h-full w-full overflow-hidden">
                {img.src ? (
                  <img
                    src={img.thumb || img.src}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <PhotoPlaceholder caption={img.caption} />
                )}
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-wine-deep/95 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            /* pointer-events: none while fading out, so a closing (or stuck)
               overlay can never swallow taps meant for the page underneath */
            exit={{ opacity: 0, pointerEvents: "none" }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={images[active].alt}
          >
            {/* Own AnimatePresence for the swapping photo: remounting a keyed
                child directly inside the outer one left the overlay stuck
                (invisible but blocking taps) after changing photos. */}
            <AnimatePresence initial={false} mode="popLayout" custom={dir}>
              <motion.figure
                key={active}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative w-full max-w-lg touch-pan-y select-none"
                onClick={(e) => e.stopPropagation()}
                /* Swipe left/right to change photo (mainly for touch screens) */
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, { offset, velocity }) => {
                  if (offset.x < -60 || velocity.x < -500) step(1);
                  else if (offset.x > 60 || velocity.x > 500) step(-1);
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden border border-gold/50 p-2">
                  <div className="relative h-full w-full overflow-hidden">
                    {images[active].src ? (
                      <img
                        src={images[active].src}
                        alt={images[active].alt}
                        draggable={false}
                        className="pointer-events-none h-full w-full object-cover"
                      />
                    ) : (
                      <PhotoPlaceholder caption={images[active].caption} />
                    )}
                  </div>
                </div>
                <figcaption className="mt-4 text-center font-script text-3xl text-gold-light">
                  {images[active].caption}
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="lightbox-btn left-1 z-10 border-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] hover:bg-transparent hover:text-ivory sm:left-8"
              aria-label={t("previousPhoto")}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 5 L8 12 L15 19" />
              </svg>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="lightbox-btn right-1 z-10 border-0 drop-shadow-[0_1px_3px_rgba(0,0,0,0.7)] hover:bg-transparent hover:text-ivory sm:right-8"
              aria-label={t("nextPhoto")}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 5 L16 12 L9 19" />
              </svg>
            </button>
            <button
              type="button"
              onClick={close}
              className="lightbox-btn right-3 top-5 translate-y-0 sm:right-8"
              aria-label={t("close")}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6 L18 18 M18 6 L6 18" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
