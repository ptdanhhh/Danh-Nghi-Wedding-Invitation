import { useConfig, useT } from "../i18n/LanguageContext";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function Venue() {
  const { venue } = useConfig();
  const t = useT();
  const q = encodeURIComponent(`${venue.name}, ${venue.address}`);
  const embed =
    venue.mapEmbedUrl || `https://www.google.com/maps?q=${q}&output=embed`;
  const directions =
    venue.directionsUrl ||
    `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return (
    <section id="venue" className="bg-ivory-deep px-5 py-24 sm:py-32">
      <SectionTitle script={venue.script} title={venue.title} />
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.3fr] md:gap-14">
        <Reveal className="text-center md:text-left">
          <h3 className="text-3xl font-medium text-wine sm:text-4xl">
            {venue.name}
          </h3>
          <p className="mt-3 text-xl italic text-ink/75">{venue.address}</p>
          <p className="mt-5 max-w-md text-lg leading-[1.8] text-ink/75 md:max-w-none">
            {venue.details}
          </p>
          <a
            href={directions}
            target="_blank"
            rel="noreferrer"
            className="btn-wine mt-8 inline-flex"
          >
            {t("getDirections")}
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative border border-gold/50 p-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
              <iframe
                title={t("mapTo", { name: venue.name })}
                src={embed}
                className="absolute inset-0 h-full w-full border-0 [filter:grayscale(.35)_sepia(.25)]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
