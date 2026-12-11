import { weddingConfig as config } from "../config/wedding.config";
import Reveal from "./Reveal";
import Icon from "./ornaments/Icons";
import { Divider } from "./ornaments/Ornaments";

const BRONZE = "text-[#7a5322]";

const SIDES = ["md:flex-row", "md:flex-row-reverse"];

function Look({ icon, title, text, side }) {
  return (
    <div className={`flex flex-col items-center gap-4 md:gap-10 ${side}`}>
      <div className="flex flex-col items-center md:w-52">
        <h3 className="whitespace-nowrap font-script text-3xl text-wine md:text-4xl">
          {title}
        </h3>
        <Divider className="mt-2 w-24" />
        <p className="mt-3 min-h-[5rem] max-w-[10rem] text-lg leading-snug text-ink">
          {text}
        </p>
      </div>
      <Icon name={icon} className={`h-64 w-32 md:h-80 md:w-40 ${BRONZE}`} />
    </div>
  );
}

export default function DressCode() {
  const { title, looks } = config.dressCode;

  return (
    <section
      id="dresscode"
      className="paper-noise bg-ivory px-4 py-20 text-center sm:py-28"
    >
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center">
        <h2 className="font-script text-6xl text-wine sm:text-7xl">{title}</h2>
        <Divider className="mt-2 w-56" />

        <div className="mt-10 grid w-full grid-cols-[1fr_auto_1fr] items-stretch gap-3 md:gap-12">
          <Look {...looks[0]} side={SIDES[0]} />

          {/* centre rule with its diamond */}
          <div
            className={`relative h-64 w-px self-end bg-current md:h-80 ${BRONZE}`}
            aria-hidden="true"
          >
            <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-current" />
          </div>

          <Look {...looks[1]} side={SIDES[1]} />
        </div>
      </Reveal>
    </section>
  );
}
