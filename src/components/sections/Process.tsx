import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const steps = [
  {
    title: 'Primo contatto',
    text: 'Scrivi un messaggio o prenota una chiamata conoscitiva gratuita di 15 minuti: mi racconti in breve cosa ti porta a cercare supporto.',
  },
  {
    title: 'Colloquio conoscitivo',
    text: 'Un primo incontro, senza impegno, per capire insieme se c’è la sintonia giusta per lavorare bene insieme.',
  },
  {
    title: 'Il percorso',
    text: 'Incontri con cadenza condivisa, di solito settimanale, in studio a Torino o online, con lo stesso orario protetto ogni volta.',
  },
  {
    title: 'Verifica e continuità',
    text: 'Rivediamo insieme gli obiettivi nel tempo, con la libertà di rallentare o concludere quando è il momento giusto per te.',
  },
]

export function Process() {
  const containerRef = useRef<HTMLOListElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.75', 'end 0.6'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="percorso" className="bg-terracotta-tint py-24 md:py-32" aria-labelledby="process-heading">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          id="process-heading"
          title="Come funziona il percorso"
          lede="Quattro passaggi semplici, pensati per farti sentire al sicuro fin dal primo contatto."
        />

        <ol ref={containerRef} className="relative mx-auto flex w-full max-w-2xl flex-col gap-14">
          <div className="absolute top-2 bottom-2 left-[19px] w-px bg-ink/10" aria-hidden="true">
            <motion.div
              className="w-full origin-top bg-terracotta"
              style={{ height: '100%', scaleY: reduceMotion ? 1 : lineScale }}
            />
          </div>

          {steps.map((step, index) => (
            <Reveal key={step.title} as="li" delay={index * 0.05}>
              <div className="relative flex gap-6 pl-0">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg font-display text-lg text-terracotta ring-1 ring-terracotta/40">
                  {index + 1}
                </span>
                <div className="flex flex-col gap-2 pt-1">
                  <h3 className="text-lg font-medium text-ink">{step.title}</h3>
                  <p className="max-w-[52ch] text-[0.975rem] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  )
}
