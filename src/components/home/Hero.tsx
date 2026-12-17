import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export function Hero() {
  const { scrollY } = useScroll()
  const blob1Y = useTransform(scrollY, [0, 600], [0, -90])
  const blob2Y = useTransform(scrollY, [0, 600], [0, -55])

  return (
    <section
      id="inicio"
      className="relative overflow-hidden py-20 md:py-28 lg:py-32"
    >
      {/* Blob 1 — canto superior esquerdo */}
      <motion.div
        style={{ y: blob1Y }}
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[700px] w-[700px] rounded-full bg-[radial-gradient(circle,rgba(232,207,200,0.52),transparent_62%)]"
      />
      {/* Blob 2 — canto inferior direito */}
      <motion.div
        style={{ y: blob2Y }}
        className="pointer-events-none absolute -bottom-32 -right-32 -z-10 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(200,169,107,0.28),transparent_62%)]"
      />

      <Container>
        {/* Badge visível em mobile abaixo do eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6 flex md:hidden"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-white/80 px-4 py-2 text-xs font-semibold text-[var(--color-text-primary)] backdrop-blur">
            ✦ Experiência sofisticada
          </span>
        </motion.div>

        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Lado esquerdo com stagger */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            <motion.p
              variants={itemVariants}
              className="mb-5 text-xs font-bold uppercase tracking-[0.26em]"
              style={{ color: '#9a6f3f' }}
            >
              Sapucaia do Sul · Beleza e estética premium
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl leading-[0.95] text-[var(--color-text-primary)] md:text-7xl xl:text-[5.4rem]"
            >
              Sua beleza em uma versão ainda mais marcante.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-7 max-w-xl text-lg leading-8 md:text-[1.15rem]"
              style={{ color: '#4a3c34' }}
            >
              No MOROSSINO, cada atendimento é pensado para valorizar sua essência
              com técnica, sofisticação e uma experiência que transforma mais do
              que a imagem: transforma a forma como você se sente.
            </motion.p>

            <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-4">
              <Button
                href="https://wa.me/555134516782?text=Olá,%20gostaria%20de%20agendar%20um%20atendimento."
                target="_blank"
                rel="noreferrer"
              >
                Agendar pelo WhatsApp
              </Button>

              <Button href="#servicos" variant="secondary">
                Conhecer serviços
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-10 grid max-w-xl gap-4 pt-6 text-sm sm:grid-cols-2"
              style={{ borderTop: '1px solid rgba(74,60,52,0.2)', color: '#4a3c34' }}
            >
              <div>
                <span className="block font-bold text-[var(--color-text-primary)]">
                  Atendimento
                </span>
                Terça a sábado, das 9h às 20h
              </div>
              <div>
                <span className="block font-bold text-[var(--color-text-primary)]">
                  Endereço
                </span>
                Rua Nossa Senhora da Conceição, 876
              </div>
            </motion.div>
          </motion.div>

          {/* Lado direito */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative"
          >
            <div className="relative rounded-[40px] border border-white/60 bg-white/60 p-4 shadow-[var(--shadow-large)] backdrop-blur">
              <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                <div className="relative h-[520px] w-full overflow-hidden rounded-[32px] bg-[linear-gradient(160deg,#f5e6df_0%,#e8d0c4_100%)]">
                  <img
                    src="/images/hero-thais.jpg"
                    alt="Thais Morossino"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <div className="relative h-[250px] w-full overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#f0e2da_0%,#ddc8be_100%)]">
                    <img
                      src="/images/hero-placa.jpg"
                      alt="Estética Morossino"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                  </div>

                  {/* Card premium com shimmer pulsante */}
                  <div className="group relative overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
                    {/* Shimmer pulsante */}
                    <motion.div
                      className="pointer-events-none absolute inset-0"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                      style={{
                        background: 'linear-gradient(108deg, transparent 30%, rgba(200,169,107,0.12) 50%, transparent 70%)',
                        width: '60%',
                      }}
                    />
                    <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      Assinatura premium
                    </p>
                    <p className="font-heading mt-3 text-3xl leading-tight text-[var(--color-text-primary)]">
                      Cuidado, presença e resultado em cada detalhe.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Badge flutuante — visível só em desktop */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute -left-6 top-10 hidden rounded-full border border-[var(--color-border)] bg-white/90 px-5 py-3 shadow-[var(--shadow-soft)] backdrop-blur md:block"
            >
              <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                ✦ Experiência sofisticada
              </span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
