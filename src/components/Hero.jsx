import { motion, useReducedMotion } from "framer-motion";
import { useConfig, useT } from "../i18n/LanguageContext";
import Crest from "./ornaments/Crest";
import { CornerFlourishes, Divider } from "./ornaments/Ornaments";

/** Full-screen burgundy opener. Animates once the envelope has closed (`ready`). */
export default function Hero({ ready }) {
  const config = useConfig();
  const t = useT();
  const { couple, date, hero } = config;
  const reduce = useReducedMotion();

  const item = (i) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: {
      duration: 1.2,
      delay: 0.3 + i * 0.22,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="home"
      className="paper-noise relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-wine-deep px-6 py-24 text-center text-ivory"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgb(var(--c-wine) / .85), transparent 75%)",
        }}
      />

      {/* Double hairline frame */}
      <div className="pointer-events-none absolute inset-4 border border-gold/40 sm:inset-8" />
      <div className="pointer-events-none absolute inset-[22px] border border-gold/15 sm:inset-[38px]" />
      <CornerFlourishes size="w-14 sm:w-24" inset="p-6 sm:p-12" />

      <div className="relative flex flex-col items-center">
        <motion.div {...item(0)}>
          <Crest initials={couple.initials} className="w-20 sm:w-24" />
        </motion.div>
        <motion.p {...item(1)} className="mt-6 text-lg italic text-ivory/75">
          {hero.hostLine}
        </motion.p>
        <h1 className="mt-4 flex flex-col items-center font-script leading-[1] text-ivory">
          <motion.span
            {...item(2)}
            className="text-[4.2rem] text-ivory-deep sm:text-8xl md:text-9xl"
          >
            {couple.partnerOne}
          </motion.span>
          <motion.span
            {...item(2.6)}
            className="my-1 text-4xl text-gold sm:text-5xl"
          >
            &amp;
          </motion.span>
          <motion.span
            {...item(3.2)}
            className="text-[4.2rem] text-ivory-deep sm:text-8xl md:text-9xl"
          >
            {couple.partnerTwo}
          </motion.span>
        </h1>
        <motion.p
          {...item(4)}
          className="mt-6 max-w-xs text-lg italic text-ivory/75"
        >
          {hero.inviteLine}
        </motion.p>
        <motion.div {...item(4.5)} className="mt-6">
          <Divider className="w-40" />
        </motion.div>
        <motion.div {...item(5)} className="mt-5 space-y-1">
          <p className="text-xl text-gold-light">{date.displayLong}</p>
          <p className="text-base italic text-ivory/70">{date.displayYear}</p>
          <p className="pt-2 text-sm uppercase tracking-invite text-ivory/60">
            {date.city}
          </p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#countdown"
        aria-label={t("scrollToCountdown")}
        className="absolute bottom-10 left-1/2 flex h-12 w-6 -translate-x-1/2 justify-center"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <motion.span
          className="block h-6 w-px bg-gold"
          animate={reduce ? {} : { y: [0, 18, 0], opacity: [0, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.a>
    </section>
  );
}

// import { motion, useReducedMotion } from "framer-motion";
// import { useConfig, useT } from "../i18n/LanguageContext";
// import Crest from "./ornaments/Crest";
// import { Divider, Frame } from "./ornaments/Ornaments";

// /** Wine opener with the engraved frame. Animates once the envelope has closed (`ready`). */
// export default function Hero({ ready }) {
//   const { couple, date, hero } = config;
//   const reduce = useReducedMotion();

//   const item = (i) => ({
//     initial: { opacity: 0, y: reduce ? 0 : 24 },
//     animate: ready ? { opacity: 1, y: 0 } : {},
//     transition: {
//       duration: 1.2,
//       delay: 0.3 + i * 0.22,
//       ease: [0.22, 1, 0.36, 1],
//     },
//   });

//   return (
//     <section
//       id="home"
//       className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-wine-deep px-16 py-24 text-center text-ivory"
//     >
//       <Frame color="rgb(var(--c-gold))" />

//       <div className="relative flex flex-col items-center">
//         <motion.div {...item(0)}>
//           <Crest initials={couple.initials} className="w-16 sm:w-20" />
//         </motion.div>
//         <motion.p {...item(1)} className="mt-5 text-lg italic text-ivory/75">
//           {hero.hostLine}
//         </motion.p>
//         <h1 className="mt-3 flex flex-col items-center font-script leading-[1.1] text-ivory">
//           <motion.span {...item(2)} className="text-6xl sm:text-8xl">
//             {couple.partnerOne}
//           </motion.span>
//           <motion.span {...item(2.6)} className="text-4xl text-gold">
//             &amp;
//           </motion.span>
//           <motion.span {...item(3.2)} className="text-6xl sm:text-8xl">
//             {couple.partnerTwo}
//           </motion.span>
//         </h1>
//         <motion.p
//           {...item(4)}
//           className="mt-5 max-w-xs text-lg italic text-ivory/75"
//         >
//           {hero.inviteLine}
//         </motion.p>
//         <motion.div {...item(4.5)} className="mt-5">
//           <Divider className="w-40" />
//         </motion.div>
//         <motion.div {...item(5)} className="mt-4 space-y-1">
//           <p className="text-xl text-gold-light">{date.displayLong}</p>
//           <p className="text-base italic text-ivory/70">{date.displayYear}</p>
//           <p className="pt-2 text-sm uppercase tracking-invite text-ivory/60">
//             {date.city}
//           </p>
//         </motion.div>
//       </div>

//       {/* Scroll cue */}
//       <motion.a
//         href="#countdown"
//         aria-label="Scroll to the countdown"
//         className="absolute bottom-20 left-1/2 flex h-12 w-6 -translate-x-1/2 justify-center"
//         initial={{ opacity: 0 }}
//         animate={ready ? { opacity: 1 } : {}}
//         transition={{ delay: 2.2, duration: 1 }}
//       >
//         <motion.span
//           className="block h-6 w-px bg-gold"
//           animate={reduce ? {} : { y: [0, 18, 0], opacity: [0, 1, 0] }}
//           transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
//         />
//       </motion.a>
//     </section>
//   );
// }
