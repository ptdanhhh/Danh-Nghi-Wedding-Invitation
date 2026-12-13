import { useConfig } from "../i18n/LanguageContext";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import Crest from "./ornaments/Crest";

/** Arched portrait in a double gold frame; a crest placeholder until a photo is set. */
function Portrait({ photo, name }) {
  return (
    <div className="group relative mx-auto aspect-[3/4] w-full max-w-[15rem] rounded-t-full border border-gold/60 transition-[transform,border-color,box-shadow] duration-700 ease-out hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_0_36px_rgb(var(--c-gold)/0.3)] sm:max-w-[17rem]">
      {/* Pinned with inset, not h-full: iOS browsers ignore percentage heights
          inside an aspect-ratio box and let a tall photo spill out the bottom. */}
      <div className="absolute inset-2 overflow-hidden rounded-t-full bg-wine">
        {photo ? (
          <img
            src={photo}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
        ) : (
          <div className="paper-noise absolute inset-0 flex items-center justify-center">
            <Crest className="relative w-16 opacity-70" />
          </div>
        )}
        {/* Soft gold light that sweeps across the photo on hover */}
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-gold-light/25 to-transparent opacity-0 transition-[transform,opacity] duration-[1200ms] ease-out group-hover:translate-x-full group-hover:opacity-100"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function Person({ person, delay }) {
  return (
    <Reveal
      delay={delay}
      className="flex flex-1 flex-col items-center text-center"
    >
      <Portrait photo={person.photo} name={person.name} />
      <p className="mt-7 text-sm uppercase tracking-invite text-gold-light">
        {person.role}
      </p>
      {/* One line always: size scales with the screen so the longest name
          ("Đinh Thị Gia Nghi" ≈ 7× the font size wide) fits its column. */}
      <h3 className="mt-1 whitespace-nowrap font-script text-[clamp(2rem,11vw,3rem)] leading-tight text-ivory sm:text-[clamp(2rem,5.5vw,3.75rem)]">
        {person.name}
      </h3>
      {person.parents?.length > 0 && (
        <div className="mt-4 flex flex-col items-center">
          <span className="mb-3 h-px w-12 bg-gold/50" aria-hidden="true" />
          <p className="text-base italic text-ivory/60">{person.relation}</p>
          {person.parents.map((parent, i) => (
            <p key={i} className="mt-1 text-lg tracking-wide text-ivory/90">
              {parent}
            </p>
          ))}
        </div>
      )}
    </Reveal>
  );
}

export default function BrideGroom() {
  const { brideGroom } = useConfig();
  const [first, second] = brideGroom.people;

  return (
    <section
      id="couple"
      className="paper-noise relative bg-wine px-6 py-24 sm:py-32"
    >
      <SectionTitle dark script={brideGroom.script} title={brideGroom.title} />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 sm:flex-row sm:items-start sm:gap-6">
        <Person person={first} delay={0.1} />
        <Reveal
          delay={0.2}
          className="font-script text-6xl leading-none text-gold sm:mt-40 sm:text-7xl"
        >
          <span aria-hidden="true">&amp;</span>
        </Reveal>
        <Person person={second} delay={0.3} />
      </div>
    </section>
  );
}
