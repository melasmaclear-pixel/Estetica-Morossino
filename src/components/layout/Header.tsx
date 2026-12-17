import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

function WhatsAppIconSmall() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function Logo({ onClick, scrolled }: { onClick?: () => void; scrolled?: boolean }) {
  return (
    <a
      href="#inicio"
      onClick={onClick}
      className="group flex flex-col items-center gap-[3px] no-underline"
      aria-label="MOROSSINO — Estética Premium"
      style={{
        transform: scrolled ? 'scale(0.88)' : 'scale(1)',
        transition: 'transform 0.35s ease',
        transformOrigin: 'left center',
      }}
    >
      <div className="flex items-center gap-[10px]">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
          <rect x="1" y="1" width="10" height="10" rx="1" transform="rotate(45 6 6)" stroke="var(--color-primary)" strokeWidth="1" fill="none"/>
        </svg>
        <span className="font-heading text-[1.72rem] leading-none tracking-[0.16em] text-[var(--color-text-primary)] transition-opacity duration-200 group-hover:opacity-75">
          MOROSSINO
        </span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
          <rect x="1" y="1" width="10" height="10" rx="1" transform="rotate(45 6 6)" stroke="var(--color-primary)" strokeWidth="1" fill="none"/>
        </svg>
      </div>
      <div className="flex items-center gap-[8px]">
        <div className="h-px w-7 bg-[var(--color-primary)]/45" />
        <span
          className="text-[0.46rem] font-semibold uppercase tracking-[0.42em] text-[var(--color-accent)]"
          style={{ fontFamily: 'var(--font-body)' }}
        >
          Estética Premium
        </span>
        <div className="h-px w-7 bg-[var(--color-primary)]/45" />
      </div>
    </a>
  )
}

const navLinks = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#espaco', label: 'O espaço' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Rastreia seção ativa via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map(l => l.href.slice(1))
    const observers: IntersectionObserver[] = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-35% 0px -55% 0px' }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <>
      <header className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled ? 'border-[var(--color-border)]/80 bg-[var(--color-background)]/95 shadow-[var(--shadow-soft)] backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
        <Container className="flex items-center justify-between py-4">
          <Logo onClick={closeMenu} scrolled={scrolled} />

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ href, label }) => {
              const id = href.slice(1)
              const isActive = activeSection === id
              return (
                <a
                  key={href}
                  href={href}
                  className={`relative text-sm transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-[var(--color-accent)] after:transition-all after:duration-300 hover:text-[var(--color-text-primary)] hover:after:w-full ${
                    isActive
                      ? 'font-semibold text-[var(--color-accent)] after:w-full'
                      : 'text-[var(--color-text-secondary)] after:w-0'
                  }`}
                >
                  {label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex"
            >
              <WhatsAppIconSmall />
              Agendar
            </Button>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-white transition-colors hover:bg-[var(--color-surface)] md:hidden"
              aria-label="Abrir menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(true)}
            >
              <Menu className="h-5 w-5 text-[var(--color-text-primary)]" />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-[998] bg-black/20 backdrop-blur-sm md:hidden"
              onClick={closeMenu}
            />

            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 320 }}
              className="fixed inset-y-0 right-0 z-[999] flex w-[85vw] max-w-sm flex-col bg-[var(--color-background)] shadow-[var(--shadow-large)] md:hidden"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-4">
                <Logo />
                <button
                  type="button"
                  onClick={closeMenu}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-white transition-colors hover:bg-[var(--color-surface)]"
                  aria-label="Fechar menu"
                >
                  <X className="h-5 w-5 text-[var(--color-text-primary)]" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-6">
                {navLinks.map(({ href, label }, i) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: 0.06 + i * 0.05 }}
                    className="font-heading flex items-center rounded-[14px] px-4 py-4 text-2xl text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface)] hover:text-[var(--color-accent)]"
                  >
                    {label}
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.35 }}
                className="border-t border-[var(--color-border)] px-6 py-6"
              >
                <Button
                  href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full"
                >
                  Agendar pelo WhatsApp
                </Button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
