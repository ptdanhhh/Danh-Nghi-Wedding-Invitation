import { AnimatePresence, motion } from 'framer-motion'
import { useConfig, useT } from '../i18n/LanguageContext'
import { useCountdown } from '../hooks/useCountdown'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

function Unit({ value, label }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div className="flex flex-1 flex-col items-center px-2">
      <div className="relative h-[3.4rem] overflow-hidden sm:h-[5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            className="block text-5xl font-light tabular-nums leading-none text-wine sm:text-7xl"
            initial={{ y: '-60%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '60%', opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {padded}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1 text-base italic text-ink/60">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const config = useConfig()
  const tr = useT()
  const { countdown, date } = config
  const t = useCountdown(date.iso)

  return (
    <section id="countdown" className="bg-ivory px-6 py-24 sm:py-32">
      {t.done ? (
        <SectionTitle script={countdown.afterScript} title={countdown.afterTitle} />
      ) : (
        <SectionTitle script={countdown.script} title={countdown.title} />
      )}
      <Reveal delay={0.15} className="mx-auto max-w-2xl">
        {/* Counts down to the date, then keeps counting up the time since */}
        <div className="flex divide-x divide-gold/40" role="timer" aria-live="off">
          <Unit value={t.days} label={tr(t.days === 1 ? 'day' : 'days')} />
          <Unit value={t.hours} label={tr('hours')} />
          <Unit value={t.minutes} label={tr('minutes')} />
          <Unit value={t.seconds} label={tr('seconds')} />
        </div>
      </Reveal>
    </section>
  )
}
