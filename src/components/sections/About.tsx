import { GraduationCap, ShieldCheck, Sprout } from 'lucide-react'
import { Container } from '../ui/Container'
import { Reveal } from '../ui/Reveal'

const credentials = [
  {
    icon: ShieldCheck,
    text: 'Iscritta all’Ordine degli Psicologi del Piemonte, n. 10057',
  },
  {
    icon: GraduationCap,
    text: 'Psicoterapeuta a orientamento psicoanalitico, formata presso la Scuola di Psicoterapia Psicoanalitica di Torino',
  },
  {
    icon: Sprout,
    text: 'Specializzazione in età evolutiva',
  },
]

export function About() {
  return (
    <section id="chi-sono" className="bg-terracotta-tint py-24 md:py-32" aria-labelledby="about-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <img
            src="/alice-portrait-removebg-preview.png"
            alt="Ritratto di Alice Pescara, sorridente, luce calda naturale."
            className="mx-auto w-full max-w-lg"
            width={412}
            height={605}
            loading="lazy"
          />
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal>
            <h2 id="about-heading" className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-ink">
              Chi sono
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/90">
              Sono Alice Pescara, psicologa iscritta all&rsquo;Ordine degli
              Psicologi del Piemonte (10057) e psicoterapeuta a orientamento
              psicoanalitico, formata presso la Scuola di Psicoterapia
              Psicoanalitica di Torino, con specializzazione in età evolutiva.
              Nel corso della mia formazione ho collaborato con il servizio di
              psicologia della salute dell&rsquo;età evolutiva e collaboro
              tuttora con Associazione Verba di Torino per il Fior di Loto, un
              servizio antiviolenza rivolto alle persone con disabilità.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/90">
              Credo in una psicologia che si prenda cura della comunità tutta,
              riconoscendo come parte di essa l&rsquo;essere umano in quanto
              portatore di esperienze, vissuti e storie da raccontare.
            </p>
          </Reveal>

          <Reveal delay={0.17}>
            <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink/90">
              Esercito la libera professione nel mio studio privato, che vuole
              essere uno spazio di accoglienza e condivisione del mondo interno
              del paziente, dove lavorare insieme per comprendere bisogni e
              significati. Lo studio si trova a Torino in Corso Regina
              Margherita 95, tra il quartiere Vanchiglia e Aurora, ed è
              facilmente raggiungibile a piedi dal centro città. La zona è ben
              servita dai mezzi pubblici.
            </p>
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
