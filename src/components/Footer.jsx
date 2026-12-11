import { weddingConfig as config } from "../config/wedding.config";
import Reveal from "./Reveal";
import Crest from "./ornaments/Crest";
import { Divider } from "./ornaments/Ornaments";

export default function Footer() {
  const { footer, couple, date } = config;
  return (
    <footer className="paper-noise relative overflow-hidden bg-wine-deep px-6 pb-16 pt-24 text-center text-ivory">
      <Reveal className="relative mx-auto flex max-w-md flex-col items-center">
        <Crest initials={couple.initials} className="w-16" />
        <p className="mt-6 font-script text-6xl text-gold-light">
          {footer.script}
        </p>
        <p className="mt-3 text-xl italic leading-relaxed text-ivory/80">
          {footer.message}
        </p>
        <Divider className="mt-8 w-40" />
        <p className="mt-6 font-script text-4xl text-ivory">
          {couple.partnerOne} <span className="text-gold">&amp;</span>{" "}
          {couple.partnerTwo}
        </p>
        <p className="mt-2 text-sm uppercase tracking-invite text-ivory/60">
          {date.displayShort}
        </p>
      </Reveal>
    </footer>
  );
}
