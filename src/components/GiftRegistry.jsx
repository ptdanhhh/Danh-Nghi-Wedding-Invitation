import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useConfig, useT } from '../i18n/LanguageContext'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'

function CopyButton({ value }) {
  const t = useT()
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable: ignore */
    }
  }
  return (
    <button type="button" onClick={copy} className="ml-3 text-sm italic text-wine underline decoration-gold/60 underline-offset-4">
      {t(copied ? 'copied' : 'copy')}
    </button>
  )
}

function Item({ item, open, onToggle, index }) {
  const panelId = `gift-panel-${index}`
  return (
    <div className="border-b border-gold/40">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-2xl font-medium text-wine">{item.title}</span>
        <motion.span animate={{ rotate: open ? 45 : 0 }} className="text-3xl font-light leading-none text-gold" aria-hidden="true">
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-lg leading-[1.8] text-ink/80">
              {item.description && <p>{item.description}</p>}
              {item.details && (
                <dl className="mt-3 space-y-1">
                  {item.details.map((d) => (
                    <div key={d.label} className="flex flex-wrap items-baseline gap-x-3">
                      <dt className="italic text-ink/60">{d.label}</dt>
                      <dd className="font-medium text-ink">
                        {d.value}
                        {d.copy && <CopyButton value={d.value} />}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {item.link && (
                <a href={item.link.url} target="_blank" rel="noreferrer" className="btn-wine mt-5 inline-flex">
                  {item.link.label}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function GiftRegistry() {
  const { registry } = useConfig()
  const [open, setOpen] = useState(null)
  if (!registry.enabled) return null

  return (
    <section id="gifts" className="bg-ivory px-5 py-24 sm:py-32">
      <SectionTitle script={registry.script} title={registry.title} />
      <Reveal className="mx-auto max-w-xl">
        <p className="mb-8 text-center text-lg italic leading-[1.8] text-ink/75">{registry.intro}</p>
        <div className="border-t border-gold/40">
          {registry.items.map((item, i) => (
            <Item key={item.title} item={item} index={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
