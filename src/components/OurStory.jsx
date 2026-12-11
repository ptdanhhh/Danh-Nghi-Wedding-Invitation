import { weddingConfig as config } from "../config/wedding.config";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { CornerFlourishes } from "./ornaments/Ornaments";

export default function OurStory() {
  const { story } = config;
  return (
    <section
      id="story"
      className="paper-noise relative bg-ivory-deep px-5 py-24 sm:py-32"
    >
      <SectionTitle script={story.script} title={story.title} />
      <Reveal delay={0.1} className="relative mx-auto max-w-2xl">
        {/* Framed "card" */}
        <div className="relative border border-gold/50 bg-ivory px-7 py-14 sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-2 border border-gold/20" />
          <CornerFlourishes size="w-10 sm:w-14" inset="p-3" />
          <div className="relative space-y-6 text-center text-lg leading-[1.8] text-ink/85 sm:text-xl">
            {story.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.12} y={16}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal
            delay={0.6}
            className="relative mt-10 text-center font-script text-4xl text-wine"
          >
            {story.signature}
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
