import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { RevealGroup } from '../ui/Reveal'
import { staggerItem } from '../../lib/motion'
import { motion } from 'framer-motion'

const areas = [
  {
    image: '/children.svg',
    tint: 'bg-terracotta-tint',
    title: 'Infanzia',
    text: 'Un sostegno per i più piccoli e le loro famiglie, per accompagnare le prime difficoltà emotive e relazionali.',
  },
  {
    image: '/young.svg',
    tint: 'bg-verdone-tint',
    title: 'Adolescenza',
    text: 'Uno spazio di ascolto per ragazze e ragazzi alle prese con cambiamenti, identità e relazioni.',
  },
  {
    image: '/adult.svg',
    tint: 'bg-bordeaux-tint',
    title: 'Giovani adulti',
    text: 'Un accompagnamento per orientarsi tra scelte, autonomia e nuove responsabilità nel passaggio all’età adulta.',
  },
  {
    image: '/fatherhood.svg',
    tint: 'bg-terracotta-tint',
    title: 'Genitorialità',
    text: 'Un sostegno per genitori che affrontano le sfide quotidiane dell’educazione e della relazione con i figli.',
  },
]

export function Services() {
  return (
    <section id="ambiti" className="py-24 md:py-32" aria-labelledby="services-heading">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          id="services-heading"
          title="Ambiti di intervento"
          lede="Ogni percorso è diverso, ma alcune richieste tornano più spesso. Ecco i temi che affronto più frequentemente in studio."
        />

        <RevealGroup
          as="ul"
          className="grid grid-cols-1 gap-8 sm:grid-cols-2"
        >
          {areas.map(({ image, tint, title, text }) => (
            <motion.li
              key={title}
              variants={staggerItem}
              className={`flex flex-col gap-6 rounded-[28px] p-8 md:p-10 ${tint}`}
            >
              <span className="flex h-[160px] w-[160px] items-center justify-center">
                <img src={image} alt="" className="h-full w-full object-contain" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-medium text-ink">{title}</h3>
              <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted">{text}</p>
            </motion.li>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
