import { motion } from 'framer-motion'
import { authorityStats } from '../../data/siteContent'
import { Container } from '../ui/Container'

export function AuthorityStrip() {
  return (
    <section className="pb-6 md:pb-8" aria-label="Diferenciais MOROSSINO">
      <Container>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-border)] shadow-[var(--shadow-soft)] md:grid-cols-4">
          {authorityStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="flex min-h-[112px] flex-col items-center justify-center gap-2 bg-white/95 px-4 py-6 text-center backdrop-blur"
            >
              <span className="font-heading text-2xl font-medium leading-tight text-[var(--color-text-primary)] md:text-3xl">
                {stat.value}
              </span>
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-[var(--color-text-light)] md:text-xs">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
