import { motion, type Transition } from 'framer-motion'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

const photoTransition = (delay: number): Transition => ({
  duration: 0.7,
  delay,
  ease: 'easeOut',
})

export function ExperienceSection() {
  return (
    <section
      id="espaco"
      className="section-space"
      style={{ background: 'linear-gradient(135deg, #5c4a3a 0%, #4a3828 60%, #3d2e24 100%)' }}
    >
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Texto entra da esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <SectionHeading
              eyebrow="O espaço"
              title="Um ambiente pensado para fazer você se sentir ainda mais incrível."
              description="No MOROSSINO, o ambiente faz parte da experiência. Cada detalhe foi pensado para acolher, transmitir bem-estar e tornar seu momento de cuidado ainda mais especial."
              dark
            />

            {/* Linha dourada decorativa */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
              className="mt-8"
              style={{
                height: '1px',
                width: '80px',
                background: 'linear-gradient(90deg, rgba(200,169,107,0.8), transparent)',
                transformOrigin: 'left',
              }}
            />
          </motion.div>

          {/* Fotos entram da direita com scale */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="grid gap-6 md:grid-cols-2"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={photoTransition(0.2)}
              className="relative h-[280px] w-full cursor-pointer overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#4a3830_0%,#3a2c26_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <img
                src="/images/espaco-interior.jpg"
                alt="Interior do salão"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={photoTransition(0.32)}
              className="relative h-[280px] w-full cursor-pointer overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#3d3028_0%,#2d231e_100%)] shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <img
                src="/images/espaco-noite.jpg"
                alt="Fachada noturna Morossino"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
