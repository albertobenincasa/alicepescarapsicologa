import { Container } from './ui/Container'
import { navLinks } from '../lib/nav'

export function Footer() {
  return (
    <footer className="bg-terracotta-tint pt-16 pb-10">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-display text-2xl text-ink">Alice Pescara</span>
            <span className="text-sm text-muted">Psicologa e Psicoterapeuta</span>
            <span className="text-sm text-muted">
              Ordine degli Psicologi del Piemonte, n. 10057
            </span>
          </div>

          <nav aria-label="Link del sito" className="flex flex-wrap gap-x-8 gap-y-2">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-ink/80 hover:text-ink">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-ink/10 pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Alice Pescara. Tutti i diritti riservati.</p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-ink">
              Privacy Policy
            </a>
            <a href="/cookie" className="hover:text-ink">
              Cookie Policy
            </a>
            <span>P.IVA 00000000000</span>
          </div>
        </div>
      </Container>
    </footer>
  )
}
