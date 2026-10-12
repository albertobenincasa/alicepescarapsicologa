import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { RevealGroup } from '../ui/Reveal'
import { staggerItem } from '../../lib/motion'
import { motion } from 'framer-motion'

const areas = [
  {
    image: '/undraw_children_e6ln.svg',
    tint: 'bg-terracotta-tint',
    title: 'Infanzia',
    text: 'Uno spazio sicuro nel quale poter esprimere le proprie emozioni, affrontare le difficoltà e scoprire le proprie risorse, attraverso il gioco e la condivisione. Un percorso costruito insieme alla famiglia, per accompagnarne la crescita con cura e sensibilità.',
  },
  {
    image: '/young.svg',
    tint: 'bg-bordeaux-tint',
    title: 'Adolescenza',
    text: 'L’adolescenza è un periodo di grandi cambiamenti. La psicoterapia offre uno spazio di ascolto e confronto, dove poter comprendere il proprio mondo interno, affrontare le sfide specifiche del momento e crescere con maggiore consapevolezza e fiducia in sé.',
  },
  {
    image: '/undraw_gardening_jck1.svg',
    tint: 'bg-bordeaux-tint',
    title: 'Giovani adulti',
    text: 'I giovani adulti si confrontano con scelte, cambiamenti e nuove responsabilità. Nel percorso di psicoterapia si lavora insieme per accogliere i bisogni e le complessità di questa fase della vita, trovare equilibrio, valorizzare le proprie risorse e affrontare il futuro con maggiore serenità.',
  },
  {
    image: '/fatherhood.svg',
    tint: 'bg-terracotta-tint',
    title: 'Genitorialità',
    text: 'Uno spazio dedicato ai genitori, pensato per sostenerli nel loro ruolo di cura e accudimento. Un percorso che aiuta a comprendere meglio i bisogni propri e dei figli, ad affrontare dubbi e difficoltà e a rafforzare le proprie competenze genitoriali, vivendo la genitorialità con maggiore serenità, consapevolezza e fiducia.',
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
              <span className="flex h-[180px] w-full items-center justify-start">
                <img src={image} alt="" className="h-full w-auto max-w-full object-contain" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-medium text-ink">{title}</h3>
              <p className="max-w-[46ch] text-[1.0625rem] leading-relaxed text-muted">{text}</p>
            </motion.li>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
