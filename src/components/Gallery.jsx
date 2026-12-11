import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig as config } from "../config/wedding.config";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Crest from "./ornaments/Crest";
import Botanical from "./ornaments/Botanical";

/** Placeholder shown until the buyer adds a real photo. */
function PhotoPlaceholder({ caption, seed }) {
  return (
    <div className="paper-noise absolute inset-0 flex flex-col items-center justify-center bg-wine text-center">
      <Botanical seed={seed} count={4} />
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

export default function Gallery() {
  const { gallery } = config;
  const images = gallery.images;
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i + dir + images.length) % images.length),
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

  return (
    <section id="gallery" className="bg-ivory px-4 py-24 sm:py-32">
      <SectionTitle script={gallery.script} title={gallery.title} />
      <div className="mx-auto grid max-w-5xl auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-3">
        {images.map((img, i) => (
          <Reveal
            key={i}
            delay={(i % 3) * 0.1}
            className={SHAPES[i % SHAPES.length]}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block h-full w-full overflow-hidden border border-gold/40 p-1.5"
              aria-label={`Open photo: ${img.alt}`}
            >
              <div className="relative h-full w-full overflow-hidden">
                {img.src ? (
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <PhotoPlaceholder caption={img.caption} seed={200 + i} />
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
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={images[active].alt}
          >
            <motion.figure
              key={active}
              className="relative w-full max-w-lg"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-gold/50 p-2">
                <div className="relative h-full w-full overflow-hidden">
                  {images[active].src ? (
                    <img
                      src={images[active].src}
                      alt={images[active].alt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <PhotoPlaceholder
                      caption={images[active].caption}
                      seed={200 + active}
                    />
                  )}
                </div>
              </div>
              <figcaption className="mt-4 text-center font-script text-3xl text-gold-light">
                {images[active].caption}
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="lightbox-btn left-3 sm:left-8"
              aria-label="Previous photo"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="lightbox-btn right-3 sm:right-8"
              aria-label="Next photo"
            >
              ›
            </button>
            <button
              type="button"
              onClick={close}
              className="lightbox-btn right-3 top-5 translate-y-0 sm:right-8"
              aria-label="Close"
            >
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
