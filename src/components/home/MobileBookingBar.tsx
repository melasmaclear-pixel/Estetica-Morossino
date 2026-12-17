import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, MessageCircle, X } from 'lucide-react'

const WHATSAPP_NUMBER = '555134516782'

export function MobileBookingBar() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [service, setService] = useState('Mechas')
  const [period, setPeriod] = useState('Tenho flexibilidade')
  const [details, setDetails] = useState('')

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = [
      'Olá! Gostaria de solicitar um agendamento no MOROSSINO.',
      '',
      `Nome: ${name.trim()}`,
      `Serviço: ${service}`,
      `Preferência de horário: ${period}`,
      details.trim() ? `Observações: ${details.trim()}` : '',
      '',
      'Poderiam me informar a disponibilidade, por favor?',
    ].filter(Boolean).join('\n')
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setOpen(false)
  }

  return (
    <>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--color-border)] bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:bottom-5 md:left-auto md:right-6 md:w-auto md:rounded-full md:border md:p-2 md:shadow-[var(--shadow-medium)]"
        aria-label="Agendamento rápido"
      >
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,#c8a96b_0%,#e8d49a_48%,#d4b472_100%)] px-7 py-3 text-sm font-bold tracking-wide text-[#302318] shadow-[0_8px_24px_rgba(154,112,48,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(154,112,48,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a7030]"
        >
          <CalendarDays className="h-4 w-4" />
          Solicitar agendamento
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-end justify-center bg-[#1c1511]/55 p-0 backdrop-blur-sm sm:items-center sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={event => {
              if (event.target === event.currentTarget) setOpen(false)
            }}
          >
            <motion.section
              role="dialog"
              aria-modal="true"
              aria-labelledby="booking-title"
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="max-h-[92dvh] w-full overflow-y-auto rounded-t-[28px] border border-white/70 bg-[var(--color-background)] p-5 shadow-[0_28px_90px_rgba(0,0,0,0.24)] sm:max-w-lg sm:rounded-[28px] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-[var(--color-accent)]">MOROSSINO · Atendimento</p>
                  <h2 id="booking-title" className="font-heading mt-2 text-4xl leading-tight text-[var(--color-text-primary)]">Vamos encontrar seu melhor horário.</h2>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-text-secondary)]">Preencha os dados e continue a solicitação pelo WhatsApp. O horário só será confirmado pela equipe.</p>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Fechar formulário" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition hover:bg-[var(--color-surface-deep)]">
                  <X className="h-4 w-4" />
                </button>
              </div>

              <form onSubmit={submitRequest} className="mt-6 space-y-4">
                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Seu nome
                  <input required autoComplete="name" value={name} onChange={event => setName(event.target.value)} placeholder="Como podemos chamar você?" className="mt-2 min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm font-normal outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/15" />
                </label>

                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Serviço desejado
                  <select value={service} onChange={event => setService(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm font-normal outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/15">
                    <option>Mechas</option>
                    <option>Mega Hair</option>
                    <option>Corte e finalização</option>
                    <option>Sobrancelhas</option>
                    <option>Cílios</option>
                    <option>Unhas</option>
                    <option>Outro serviço</option>
                  </select>
                </label>

                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Melhor período
                  <select value={period} onChange={event => setPeriod(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-[var(--color-border)] bg-white px-4 text-sm font-normal outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/15">
                    <option>Tenho flexibilidade</option>
                    <option>Manhã</option>
                    <option>Início da tarde</option>
                    <option>Fim da tarde</option>
                    <option>Sábado</option>
                  </select>
                </label>

                <label className="block text-sm font-semibold text-[var(--color-text-primary)]">
                  Algum detalhe? <span className="font-normal text-[var(--color-text-light)]">(opcional)</span>
                  <textarea value={details} onChange={event => setDetails(event.target.value)} rows={2} maxLength={400} placeholder="Conte brevemente o que você deseja..." className="mt-2 w-full resize-y rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/15" />
                </label>

                <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#216b45] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_22px_rgba(33,107,69,0.2)] transition hover:-translate-y-0.5 hover:bg-[#195b39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#216b45]">
                  <MessageCircle className="h-4 w-4" />
                  Continuar pelo WhatsApp
                </button>
                <p className="text-center text-[0.68rem] leading-5 text-[var(--color-text-light)]">Seus dados serão usados apenas para preparar esta mensagem de agendamento. Nenhum horário é reservado automaticamente.</p>
              </form>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
