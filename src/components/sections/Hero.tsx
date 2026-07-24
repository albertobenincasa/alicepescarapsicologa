import { motion, useReducedMotion } from 'framer-motion'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import heroMountain from '../../assets/hero-mountain.webp'

const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-heading">
      <img
        src={heroMountain}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        aria-hidden="true"
        width={2400}
        height={1600}
        loading="eager"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/45 to-ink/10"
        aria-hidden="true"
      />

      <Container className="relative flex min-h-[560px] flex-col items-start justify-end gap-8 py-20 md:min-h-[680px] md:py-28">
        <motion.h1
          id="hero-heading"
          className="max-w-xl text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] tracking-[-0.02em] text-white"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE_OUT_QUART }}
        >
          Uno spazio per ascoltarti, senza fretta.
        </motion.h1>

        <motion.p
          className="max-w-md text-[1.0625rem] leading-relaxed text-white/85"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT_QUART }}
        >
          Un percorso psicologico su misura per affrontare ansia, stress, difficoltà
          relazionali e i momenti di cambiamento. A Milano o online, con calma e
          riservatezza.
        </motion.p>

        <motion.div
          className="flex flex-col gap-4 sm:flex-row sm:items-center"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE_OUT_QUART }}
        >
          <Button href="#contatti">Prenota un colloquio</Button>
          <Button href="#chi-sono" variant="onImage">
            Scopri di più
          </Button>
        </motion.div>

        <motion.p
          className="max-w-md text-sm text-white/70"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease: EASE_OUT_QUART }}
        >
          Colloqui in studio a Milano o online · Prima consulenza conoscitiva ·
          Iscrizione Albo degli Psicologi della Lombardia n. 00000
        </motion.p>
      </Container>
    </section>
  )
}
