import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useConfig, useT } from "../i18n/LanguageContext";
import { downloadIcs, googleCalendarUrl } from "../utils/calendar";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Icon from "./ornaments/Icons";

/** The day's program as a vertical timeline, plus "Add to calendar". */
export default function EventDetails() {
  const config = useConfig();
  const t = useT();
  const { events, calendar, date } = config;
  const [menuOpen, setMenuOpen] = useState(false);
  const calEvent = { ...calendar, startIso: date.iso, endIso: date.endIso };

  return (
    <section
      id="program"
      className="paper-noise relative overflow-hidden bg-wine px-5 py-24 text-ivory sm:py-32"
    >
      <div className="relative">
        <SectionTitle script={events.script} title={events.title} dark />

        <ol className="relative mx-auto max-w-xl">
          {/* Timeline spine */}
          <span
            className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0"
            aria-hidden="true"
          />

          {events.items.map((ev, i) => (
            <Reveal
              as="li"
              key={ev.title}
              delay={i * 0.08}
              className="relative flex gap-5 pb-6 last:pb-0"
            >
              <span className="relative z-10 mt-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/70 bg-wine-deep text-gold-light">
                <Icon name={ev.icon} />
              </span>
              {/* <span className="relative z-10 mt-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/70 bg-wine-deep text-gold-light">
                <Icon name={ev.icon} className="h-12 w-12" />
              </span> */}
              <div className="lift flex-1 rounded-sm border border-gold/25 bg-wine-deep/50 px-5 py-4 backdrop-blur-[2px]">
                <p className="text-sm uppercase tracking-invite text-gold-light">
                  {ev.time}
                </p>
                <h3 className="mt-1 text-2xl font-medium text-ivory">
                  {ev.title}
                </h3>
                <p className="text-lg italic text-ivory/75">{ev.location}</p>
                {ev.note && (
                  <p className="mt-1 text-base text-ivory/55">{ev.note}</p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Add to calendar */}
        <Reveal
          delay={0.2}
          className="relative mt-14 flex flex-col items-center"
        >
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="btn-gold"
          >
            {t("addToCalendar")}
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -8, height: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap justify-center gap-3 pt-4">
                  <a
                    href={googleCalendarUrl(calEvent)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-light"
                  >
                    {t("googleCalendar")}
                  </a>
                  <button
                    type="button"
                    onClick={() => downloadIcs(calEvent)}
                    className="btn-outline-light"
                  >
                    {t("icsCalendar")}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
