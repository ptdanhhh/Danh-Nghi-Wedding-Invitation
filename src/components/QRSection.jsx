import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useConfig, useT } from '../i18n/LanguageContext'
import Reveal from './Reveal'
import { CornerFlourish } from './ornaments/Ornaments'

export default function QRSection() {
  const config = useConfig()
  const t = useT()
  const { qr, couple } = config
  const [url, setUrl] = useState(qr.url)

  useEffect(() => {
    if (!qr.url) setUrl(window.location.href.split('#')[0])
  }, [qr.url])

  return (
    <section id="share" className="paper-noise bg-ivory-deep px-5 py-24 sm:py-28">
      <Reveal className="mx-auto flex max-w-md flex-col items-center text-center">
        <p className="font-script text-4xl text-gold sm:text-5xl">{qr.script}</p>
        <h2 className="-mt-1 text-2xl font-medium uppercase tracking-invite text-wine sm:text-3xl">{qr.title}</h2>

        <div className="lift relative mt-10 bg-ivory p-7 shadow-[0_20px_40px_-20px_rgba(60,20,20,.35)]">
          <CornerFlourish className="absolute -left-2 -top-2 w-10" />
          <CornerFlourish className="absolute -bottom-2 -right-2 w-10" style={{ transform: 'scale(-1,-1)' }} />
          {url && (
            <QRCodeSVG
              value={url}
              size={176}
              bgColor="transparent"
              fgColor={config.theme.colors.wine}
              level="M"
              title={t('qrTitle', { one: couple.partnerOne, two: couple.partnerTwo })}
            />
          )}
        </div>
        <p className="mt-8 max-w-xs text-lg leading-relaxed text-ink/75">{qr.caption}</p>
        {url && qr.button && (
          <a href={url} target="_blank" rel="noreferrer" className="btn-wine mt-6 inline-flex">
            {qr.button}
          </a>
        )}
      </Reveal>
    </section>
  )
}
