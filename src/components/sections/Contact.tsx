import { useForm } from 'react-hook-form'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'
import { TextField } from '../ui/TextField'

type ContactFormValues = {
  name: string
  email: string
  phone?: string
  message?: string
  consent: boolean
}

const contactDetails = [
  { icon: Mail, label: 'psi.alicepescara@gmail.com', href: 'mailto:psi.alicepescara@gmail.com' },
  { icon: Phone, label: '377 357 2972', href: 'tel:+393773572972' },
  { icon: MapPin, label: 'Corso Regina Margherita 95, 10124 Torino', href: undefined },
]

export function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({ mode: 'onBlur' })

  const onSubmit = async (data: ContactFormValues) => {
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        'form-name': 'contact',
        name: data.name,
        email: data.email,
        phone: data.phone ?? '',
        message: data.message ?? '',
        consent: data.consent ? 'true' : 'false',
      }).toString(),
    })
    reset()
  }

  return (
    <section id="contatti" className="py-24 md:py-32" aria-labelledby="contact-heading">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col justify-between gap-10 rounded-[28px] bg-bordeaux-tint p-8 md:p-10">
          <div className="flex flex-col gap-10">
            <SectionHeading id="contact-heading" title="Contatti" />

            <Reveal delay={0.1}>
              <ul className="flex flex-col gap-4">
                {contactDetails.map(({ icon: Icon, label, href }) => (
                  <li key={label} className="flex items-center gap-3 text-[0.975rem] text-ink/90">
                    <Icon size={18} className="shrink-0 text-verdone" aria-hidden="true" />
                    {href ? (
                      <a href={href} className="hover:text-terracotta">
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <div className="overflow-hidden rounded-[16px]">
              <iframe
                title="Mappa dello studio, Corso Regina Margherita 95, Torino"
                src="https://www.google.com/maps?q=Corso+Regina+Margherita+95,+10124+Torino&output=embed"
                className="h-72 w-full grayscale-[15%]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            name="contact"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col gap-5 rounded-[28px] bg-terracotta-tint p-8 md:p-10"
            aria-label="Modulo di contatto"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="text" name="bot-field" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <TextField
              label="Nome e cognome"
              autoComplete="name"
              error={errors.name}
              {...register('name', { required: 'Inserisci il tuo nome.' })}
            />

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              error={errors.email}
              {...register('email', {
                required: 'Inserisci un indirizzo email.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Inserisci un indirizzo email valido.',
                },
              })}
            />

            <TextField
              label="Telefono"
              type="tel"
              autoComplete="tel"
              error={errors.phone}
              {...register('phone')}
            />

            <TextField
              label="Messaggio"
              as="textarea"
              rows={5}
              error={errors.message}
              {...register('message')}
            />

            <div className="flex items-start gap-3">
              <input
                id="consent"
                type="checkbox"
                className="mt-1 h-4 w-4 shrink-0 rounded border-ink/30 accent-terracotta focus-visible:outline-none"
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
                {...register('consent', { required: 'Il consenso è necessario per poterti rispondere.' })}
              />
              <label htmlFor="consent" className="text-sm leading-relaxed text-muted">
                Acconsento al trattamento dei miei dati personali, compresi quelli sulla salute
                eventualmente contenuti nel messaggio, secondo la{' '}
                <a href="/privacy" className="text-ink underline underline-offset-2">
                  privacy policy
                </a>
                .
              </label>
            </div>
            {errors.consent ? (
              <p id="consent-error" role="alert" className="-mt-3 text-sm text-error">
                {errors.consent.message}
              </p>
            ) : null}

            <Button type="submit" disabled={isSubmitting} className="mt-2 w-full sm:w-fit">
              {isSubmitting ? 'Invio in corso…' : 'Invia la richiesta'}
            </Button>

            <p role="status" aria-live="polite" className="text-sm text-verdone">
              {isSubmitSuccessful ? 'Grazie, ti risponderò al più presto.' : ''}
            </p>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
