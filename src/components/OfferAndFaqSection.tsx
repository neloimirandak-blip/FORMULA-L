import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Lock,
  MonitorPlay,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  COURSE_CTA_URL,
  COURSE_MODULES,
  FAQ_ITEMS,
} from '../data/courseContent';
import { CourseOfferConfig } from '../types/course';
import { MediaFrame } from './MediaFrame';

interface OfferAndFaqSectionProps {
  config: CourseOfferConfig;
  onOpenMembers: () => void;
}

export function OfferAndFaqSection({
  config,
  onOpenMembers,
}: OfferAndFaqSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const ctaHref = config.checkoutUrl?.trim() || COURSE_CTA_URL;

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Secção 11 – Apresentação da Oferta e Preço */}
      <section
        id="oferta"
        className="relative border-b border-[#A855F7]/20 bg-[#05030A] py-14 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_62%_50%_at_50%_15%,rgba(168,85,247,0.22),transparent_72%)]"
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Acesso Oficial à Formação
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              O próximo passo para desenvolver as tuas competências no{' '}
              <span className="neon-gradient-text">mercado digital.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="legacy-card-neon mx-auto mt-9 max-w-3xl overflow-hidden rounded-2xl sm:mt-12 sm:rounded-3xl"
          >
            {/* Faixa Superior Neon Roxa da Oferta */}
            <div className="border-b border-[#A855F7]/35 bg-gradient-to-r from-[#160A2B] via-[#2A1152] to-[#160A2B] px-4 py-3.5 text-center sm:px-6 sm:py-4">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#F3E8FF] uppercase sm:text-xs sm:tracking-[0.2em]">
                {config.courseName} · Formação Completa
              </p>
            </div>

            <div className="p-5 sm:p-10">
              <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#A855F7]/35 bg-[#07040E]">
                <MediaFrame
                  src={ASSETS.offerEdition}
                  alt={`Apresentação visual da formação ${config.courseName}`}
                  className="aspect-[4/3] w-full"
                />
              </div>

              <div className="mt-6 text-center sm:mt-7">
                <h3 className="font-display text-xl font-semibold text-white sm:text-3xl">
                  {config.courseName}
                </h3>
                <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base">
                  {config.shortDescription}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-[#A855F7]/20 bg-[#080410]/90 p-5 sm:mt-8 sm:p-7">
                <p className="text-center text-[11px] font-semibold tracking-[0.14em] text-[#C084FC] uppercase sm:text-xs sm:tracking-[0.16em]">
                  O Que Está Incluído no Acesso ({COURSE_MODULES.length} Módulos)
                </p>

                <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-3.5">
                  {config.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm text-zinc-200 sm:text-base"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#C084FC]/50 bg-[#A855F7]/20 text-[#E9D5FF]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-y border-[#A855F7]/25 py-6 text-center sm:mt-8 sm:py-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                  Investimento
                </p>
                <p className="font-display neon-gradient-text mt-2 text-2xl font-semibold sm:text-4xl">
                  {config.priceDisplay}
                </p>
                <p className="mt-2 text-xs text-zinc-400 sm:text-sm">
                  {config.paymentNote}
                </p>

                <div className="mx-auto mt-4 max-w-lg space-y-2 text-xs leading-relaxed text-zinc-300 sm:mt-5">
                  <p>{config.accessConditions}</p>
                  <p className="inline-flex items-center justify-center gap-1.5 text-zinc-300">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#A855F7]"
                      aria-hidden="true"
                    />
                    <span>{config.guaranteeText}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 sm:mt-8">
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="purple-cta-button flex min-h-13 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-center text-xs font-bold tracking-wide sm:min-h-14 sm:gap-3 sm:px-6 sm:py-4 sm:text-base"
                >
                  <span>QUERO ACEDER AO CURSO</span>
                  <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
                </a>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                    <span>Ligação segura ao checkout</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenMembers}
                    className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-[#C084FC]"
                  >
                    <MonitorPlay className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
                    <span>Plataforma de membros</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Secção 12 – Perguntas Frequentes */}
      <section
        id="perguntas-frequentes"
        className="border-b border-[#A855F7]/20 bg-[#080510] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Esclarecimentos
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Perguntas Frequentes
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
          </div>

          <div className="mt-9 space-y-3 sm:mt-12">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen ? 'legacy-card-neon' : 'legacy-card hover:border-[#A855F7]/40'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-7 sm:py-5"
                  >
                    <span className="text-sm font-semibold leading-snug text-white sm:text-base">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#A855F7]/25 bg-[#120C21] text-zinc-300 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 border-[#C084FC]/60 text-[#E9D5FF]' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#A855F7]/20 px-4 pt-3.5 pb-5 sm:px-7 sm:pt-4 sm:pb-6">
                      <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secção 13 – Última Chamada Para Acção */}
      <section className="relative overflow-hidden border-b border-[#A855F7]/20 bg-[#05030A] py-16 sm:py-28">
        <div className="pointer-events-none absolute inset-0">
          <MediaFrame
            src={ASSETS.closingHorizon}
            alt="Horizonte estratégico para lançamentos digitais"
            className="h-full w-full opacity-30"
            scrimClassName="absolute inset-0 bg-gradient-to-b from-[#05030A] via-[#120724]/85 to-[#05030A]"
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
            Última Chamada Para Acção
          </p>
          <h2 className="font-display mx-auto mt-3 max-w-3xl text-2xl font-semibold leading-tight text-white sm:mt-4 sm:text-5xl">
            O teu conhecimento pode ter muito mais valor quando sabes como o{' '}
            <span className="neon-gradient-text">apresentar ao mercado.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-lg">
            Aprende a compreender o funcionamento dos lançamentos digitais e descobre
            como estruturar estratégias para transformar produtos, conhecimentos e
            ideias em oportunidades de negócio.
          </p>

          <div className="mt-7 flex justify-center sm:mt-9">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="purple-cta-button inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-center text-xs font-bold tracking-wide sm:min-h-14 sm:w-auto sm:gap-3 sm:px-9 sm:py-4 sm:text-base sm:whitespace-nowrap"
            >
              <span>QUERO COMEÇAR A APRENDER</span>
              <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
