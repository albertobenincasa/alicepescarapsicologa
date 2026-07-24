import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Container } from './ui/Container'
import { Button } from './ui/Button'
import { navLinks } from '../lib/nav'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        scrolled ? 'bg-bg/85 backdrop-blur-md border-b border-ink/[0.06]' : 'bg-transparent'
      }`}
    >
      <Container className="flex items-center justify-between gap-6 py-5">
        <a href="#top" className="shrink-0 whitespace-nowrap font-display text-xl text-ink sm:text-2xl">
          Alice Pescara
        </a>

        <nav
          className="hidden min-w-0 items-center gap-5 lg:flex lg:gap-7"
          aria-label="Navigazione principale"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm text-ink/80 transition-colors hover:text-ink"
            >
              {link.shortLabel}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <Button href="#contatti" className="whitespace-nowrap px-6 py-3 text-sm">
            Prenota un colloquio
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Chiudi il menu' : 'Apri il menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[73px] z-30 flex flex-col bg-bg lg:hidden"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
          >
            <nav
              className="flex flex-1 flex-col gap-1 px-6 py-8"
              aria-label="Navigazione mobile"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-ink/[0.06] py-4 text-lg text-ink"
                >
                  {link.label}
                </a>
              ))}
              <Button href="#contatti" className="mt-6 w-full" onClick={() => setMenuOpen(false)}>
                Prenota un colloquio
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
