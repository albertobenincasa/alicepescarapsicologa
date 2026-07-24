import { GraduationCap, ShieldCheck, Sprout } from 'lucide-react'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'
import portrait from '../../assets/portrait.webp'

const credentials = [
  {
    icon: GraduationCap,
    text: 'Laurea in Psicologia Clinica, Università degli Studi di Milano',
  },
  {
    icon: ShieldCheck,
    text: 'Iscritta all’Albo degli Psicologi della Lombardia, n. 00000',
  },
  {
    icon: Sprout,
    text: 'Formazione continua in terapia cognitivo-comportamentale ed EMDR',
  },
]

export function About() {
  return (
    <section id="chi-sono" className="bg-verdone-tint py-24 md:py-32" aria-labelledby="about-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[28px] shadow-[0_20px_45px_-25px_oklch(0.22_0.015_122_/_0.35)]">
            <img
              src={portrait}
              alt="Ritratto di Alice Pescara, sorridente, luce calda naturale."
              className="aspect-[4/5] w-full object-cover"
              width={800}
              height={1000}
              loading="lazy"
            />
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal>
            <h2 id="about-heading" className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-ink">
              Chi sono
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/90">
              Sono Alice Pescara, psicologa e psicoterapeuta. Da oltre dieci anni
              accompagno persone adulte in un percorso di ascolto e comprensione di
              sé, con un approccio che unisce rigore clinico e attenzione autentica
              alla persona che ho di fronte.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/90">
              Il mio lavoro parte da un&rsquo;idea semplice: prima di essere una
              paziente, sei una persona con la sua storia, i suoi tempi e le sue
              risorse. Il mio compito è creare uno spazio sicuro in cui queste
              risorse possano emergere, senza giudizio e senza fretta.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <blockquote className="py-2 font-display text-[clamp(1.25rem,2vw,1.625rem)] leading-[1.4] text-bordeaux italic">
              &ldquo;Non sei qui per essere sistemata. Sei qui per essere
              ascoltata.&rdquo;
            </blockquote>
          </Reveal>

          <Reveal delay={0.26}>
            <ul className="flex flex-col gap-3 pt-2">
              {credentials.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm text-muted">
                  <Icon size={18} className="mt-0.5 shrink-0 text-verdone" aria-hidden="true" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
