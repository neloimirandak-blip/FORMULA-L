import { Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { TestimonialItem } from '../types/course';

interface AuthorAndTestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export function AuthorAndTestimonialsSection({
  testimonials,
}: AuthorAndTestimonialsSectionProps) {
  return (
    <>
      {/* Secção 9 – Sobre o Curso e Érico Rocha (Sem foto, conforme solicitado) */}
      <section
        id="sobre-o-curso"
        className="border-b border-[#A855F7]/20 bg-[#05030A] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Sobre o Curso e a Metodologia
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Conhece a metodologia por trás da{' '}
              <span className="neon-gradient-text">Fórmula de Lançamento.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="legacy-card-neon mt-8 rounded-2xl p-6 sm:mt-12 sm:rounded-3xl sm:p-10 lg:p-12"
          >
            <div className="mx-auto max-w-3xl space-y-4 text-sm leading-relaxed text-zinc-300 sm:space-y-5 sm:text-base">
              <p>
                Érico Rocha consolidou-se como uma referência brasileira em marketing
                digital ao difundir, no mercado lusófono, o conceito de lançamentos
                digitais estruturados e o marco conceptual conhecido como &ldquo;6 em
                7&rdquo;.
              </p>
              <p>
                A metodologia baseia-se num princípio objetivo: antes de apresentar uma
                oferta comercial, é necessário construir audiência, educar o público
                sobre o problema que procura resolver e demonstrar valor concreto por
                meio de conteúdo sequencial.
              </p>
              <p>
                Esta abordagem transformou a comercialização de produtos digitais,
                substituindo publicações aleatórias por campanhas planeadas por fases de
                pré-lançamento, abertura de oferta e análise contínua de desempenho.
              </p>
            </div>

            <div className="mx-auto mt-8 grid max-w-3xl gap-4 border-t border-[#A855F7]/25 pt-6 sm:grid-cols-2 sm:gap-6">
              <div className="rounded-xl border border-[#A855F7]/20 bg-[#080410]/80 p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-[#E9D5FF]">
                  Estrutura de Campanha
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Planeamento organizado de cada etapa antes da abertura comercial.
                </p>
              </div>
              <div className="rounded-xl border border-[#A855F7]/20 bg-[#080410]/80 p-4 sm:p-5">
                <h3 className="text-sm font-semibold text-[#E9D5FF]">
                  Transparência de Aplicação
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  Conteúdo desenhado para estudo rigoroso e execução responsável.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Secção 10 – Resultados e Depoimentos Angolanos */}
      <section className="border-b border-[#A855F7]/20 bg-[#080510] py-14 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Resultados e Depoimentos · Angola
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              O conhecimento ganha valor quando é{' '}
              <span className="neon-gradient-text">colocado em prática.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Experiências de empreendedores e formadores angolanos que aplicaram o
              método 6 em 7 para lançar produtos e serviços pela internet.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="legacy-card-neon flex flex-col justify-between rounded-2xl p-5 sm:p-7"
              >
                <div>
                  <Quote
                    className="h-6 w-6 text-[#A855F7]/80"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-sm leading-relaxed text-zinc-200">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-[#A855F7]/20 pt-4">
                  {item.verifiedResult && (
                    <p className="mb-3 text-xs font-semibold text-[#C084FC]">
                      {item.verifiedResult}
                    </p>
                  )}
                  <div className="flex items-center gap-3">
                    {item.photoUrl ? (
                      <img
                        src={item.photoUrl}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 shrink-0 rounded-full border border-[#A855F7]/40 object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C084FC]/45 bg-gradient-to-br from-[#6B21A8]/50 to-[#120C21] text-xs font-bold tracking-wider text-[#F3E8FF]">
                        {getInitials(item.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-zinc-400">
                        {item.roleOrContext}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
