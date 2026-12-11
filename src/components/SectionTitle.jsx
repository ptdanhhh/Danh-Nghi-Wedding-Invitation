import Reveal from './Reveal'
import { Divider } from './ornaments/Ornaments'

/**
 * Stationery-style heading: script word resting over a spaced serif word,
 * e.g. "Wedding / PROGRAM", with a small gold divider.
 */
export default function SectionTitle({ script, title, dark = false, id }) {
  return (
    <Reveal className="mb-12 flex flex-col items-center text-center sm:mb-16">
      <p className={`font-script text-4xl leading-none sm:text-5xl ${dark ? 'text-gold-light' : 'text-gold'}`}>{script}</p>
      <h2
        id={id}
        className={`-mt-1 text-2xl font-medium uppercase tracking-invite sm:text-3xl ${dark ? 'text-ivory' : 'text-wine'}`}
      >
        {title}
      </h2>
      <Divider className="mt-5 w-36" />
    </Reveal>
  )
}
