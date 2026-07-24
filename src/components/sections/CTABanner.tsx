import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import sagePlant from '../../assets/sage-plant.webp'

export function CTABanner() {
  return (
    <section className="py-6 md:py-10" aria-labelledby="cta-heading">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px]">
            <img
              src={sagePlant}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-bordeaux/85 via-bordeaux/45 to-bordeaux/10"
              aria-hidden="true"
            />
            <div className="relative flex min-h-[360px] flex-col items-center justify-center gap-6 px-6 py-20 text-center">
              <h2
                id="cta-heading"
                className="max-w-md text-[clamp(1.75rem,3.5vw,2.5rem)] leading-[1.15] text-white"
              >
                Il primo passo è scrivere una riga.
              </h2>
              <p className="max-w-sm text-[1.0625rem] text-white/85">
                Non serve sapere già cosa dire. Basta iniziare.
              </p>
              <Button href="#contatti" variant="onImage" className="mt-2">
                Prenota un colloquio
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
