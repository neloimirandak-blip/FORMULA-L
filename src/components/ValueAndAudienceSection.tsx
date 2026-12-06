import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { OFFER_PILLARS, TARGET_AUDIENCE } from '../data/courseContent';

export function ValueAndAudienceSection() {
  return (
    <>
      {/* Secção 4 – Apresentação da Oferta */}
      <section
        id="o-curso"
        className="relative border-b border-[#A855F7]/20 bg-[#080510] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              A Estratégia Por Trás das Vendas
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Não basta ter um bom produto. É preciso saber como o colocar diante das{' '}
              <span className="neon-gradient-text">pessoas certas.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-300 sm:mt-6 sm:space-y-4 sm:text-base">
              <p>
                Muitos empreendedores possuem conhecimentos, ideias e produtos com
                potencial, mas enfrentam dificuldades na hora de conquistar clientes e
                gerar vendas.
              </p>
              <p>
                A Fórmula de Lançamento apresenta uma abordagem estratégica para
                estruturar campanhas, preparar o público, criar ofertas e desenvolver
                processos de venda.
              </p>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {OFFER_PILLARS.map((pillar, index) => (
              <motion.article
                key={pillar.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="legacy-card group rounded-2xl p-5 transition-colors duration-200 hover:border-[#C084FC]/50 sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-[#A855F7]/20 pb-3.5 sm:pb-4">
                  <span className="font-mono-tabular text-sm font-semibold text-[#C084FC]">
                    {pillar.number}
                  </span>
                  <span className="h-px w-10 bg-gradient-to-r from-[#A855F7] to-transparent transition-all duration-200 group-hover:w-16" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white sm:mt-5 sm:text-lg">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:mt-2.5">
                  {pillar.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Secção 5 – Para Quem É Este Curso? */}
      <section className="border-b border-[#A855F7]/20 bg-[#05030A] py-14 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Para Quem É Este Curso
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Este curso pode mudar a forma como enxergas as{' '}
              <span className="neon-gradient-text">vendas na internet.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
          </motion.div>

          <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
            {TARGET_AUDIENCE.map((item) => (
              <div
                key={item.number}
                className="legacy-card rounded-2xl p-5 transition-colors duration-200 hover:border-[#C084FC]/45 sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[#A855F7]"
                    aria-hidden="true"
                  />
                  <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#C084FC]">
                    PERFIL {item.number}
                  </span>
                </div>
                <h3 className="mt-3.5 text-base font-semibold leading-snug text-white sm:mt-4">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="legacy-card-neon mx-auto mt-9 max-w-4xl rounded-2xl p-6 text-center sm:mt-12 sm:p-9">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#C084FC]/45 bg-[#A855F7]/20 text-[#E9D5FF]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-xl font-semibold text-white sm:text-2xl">
              Este curso exige aplicação.
            </h3>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base">
              Não é indicado para quem procura resultados sem estudar, executar
              estratégias ou compreender o funcionamento do mercado.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
