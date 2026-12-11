import { motion } from "framer-motion";
import { LOGO_PATH } from "../logoPath";

/**
 * Double-line oval with side diamonds and the DN monogram, in gold.
 * `draw` animates the lines drawing themselves in.
 */
const LINES = [
  // outer: top, then bottom
  "M175.5 445V322C175.5 171 298 48 449.5 48S723.5 171 723.5 322V445",
  "M175.5 540V664C175.5 815 298 938 449.5 938S723.5 815 723.5 664V540",
  // inner: top, then bottom
  "M204.5 445V322C204.5 186 314 76 449.5 76S695.5 186 695.5 322V445",
  "M204.5 540V664C204.5 801 314 911.5 449.5 911.5S695.5 801 695.5 664V540",
];

const DIAMONDS = [
  "M189.5 468L215 494L189.5 520L164 494Z",
  "M710 468L736 494L710 520L684 494Z",
];

export default function Crest({
  className = "",
  color = "rgb(var(--c-gold))",
  draw = false,
  delay = 0,
  duration = 2.2,
}) {
  const lineMotion = draw
    ? {
        initial: { pathLength: 0, opacity: 0 },
        animate: { pathLength: 1, opacity: 1 },
        transition: { duration, delay, ease: [0.65, 0, 0.35, 1] },
      }
    : {};

  const fadeMotion = draw
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { duration: 1, delay: delay + duration * 0.6 },
      }
    : {};

  return (
    <svg viewBox="160 40 579 906" className={className} aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="10" strokeLinecap="round">
        {LINES.map((d) => (
          <motion.path key={d} d={d} {...lineMotion} />
        ))}
      </g>
      <motion.g fill={color} {...fadeMotion}>
        {DIAMONDS.map((d) => (
          <path key={d} d={d} />
        ))}
        <path d={LOGO_PATH} transform="translate(274 269) scale(1.55)" />
      </motion.g>
    </svg>
  );
}
