import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Compass,
  Layers,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  COMPARISON_WITHOUT_STRATEGY,
  COMPARISON_WITH_STRATEGY,
  COURSE_MODULES,
  METHOD_STEPS,
} from '../data/courseContent';
import { MediaFrame } from './MediaFrame';

const STEP_ICONS = [Layers, Users, Compass, TrendingUp];

export function MethodAndModulesSection() {
  const [openModuleIds, setOpenModuleIds] = useState<string[]>([
    COURSE_MODULES[0].id,
  ]);

  const toggleModule = (id: string) => {
    setOpenModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const allExpanded = openModuleIds.length === COURSE_MODULES.length;

  const toggleAllModules = () => {
    if (allExpanded) {
      setOpenModuleIds([]);
    } else {
      setOpenModuleIds(COURSE_MODULES.map((mod) => mod.id));
    }
  };

  return (
    <>
      {/* Secção 6 – Como Funciona o Método? */}
      <section
        id="o-metodo"
        className="relative border-b border-[#A855F7]/20 bg-[#080510] py-14 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(168,85,247,0.16),transparent_70%)]"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Arquitetura do Método
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Como funciona o método em{' '}
              <span className="neon-gradient-text">quatro etapas.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-base">
              Cada lançamento segue uma progressão lógica: da conceção da solução à
              atração, conversão estruturada e otimização em escala.
            </p>
          </motion.div>

          <div className="relative mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {METHOD_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? Layers;
              return (
                <motion.div
                  key={step.number}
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
                    <div className="flex items-center justify-between border-b border-[#A855F7]/25 pb-3.5 sm:pb-4">
                      <span className="font-display neon-gradient-text text-3xl font-semibold sm:text-4xl">
                        {step.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C084FC]/40 bg-[#A855F7]/15 text-[#E9D5FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-bold tracking-wider text-white sm:mt-5 sm:text-lg">
                      {step.number} – {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:mt-2.5">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border border-[#A855F7]/35 bg-[#0B0714] sm:mt-10">
            <MediaFrame
              src={ASSETS.methodDesk}
              alt="Planeamento estratégico de campanhas e funis de lançamento digital"
              className="aspect-[16/9] w-full sm:aspect-[16/7]"
              scrimClassName="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080510] via-[#120824]/35 to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Secção 7 – O Que Vais Aprender? (12 Módulos Expansíveis) */}
      <section
        id="modulos"
        className="border-b border-[#A855F7]/20 bg-[#05030A] py-14 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              O Que Vais Aprender · 12 Módulos
            </p>
            <h2 className="font-display mx-auto mt-3 max-w-3xl text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Uma estratégia completa para compreender o processo de{' '}
              <span className="neon-gradient-text">lançamento digital.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={toggleAllModules}
                className="purple-cta-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold tracking-wide sm:w-auto"
              >
                {allExpanded
                  ? 'Recolher todos os módulos'
                  : 'Expandir todos os módulos'}
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-3 sm:mt-10">
            {COURSE_MODULES.map((mod) => {
              const isOpen = openModuleIds.includes(mod.id);
              return (
                <div
                  key={mod.id}
                  className={`rounded-2xl border transition-colors duration-200 ${
                    isOpen
                      ? 'legacy-card-neon'
                      : 'legacy-card hover:border-[#A855F7]/40'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleModule(mod.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-7 sm:py-5"
                  >
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                      <span className="font-mono-tabular text-[11px] font-semibold tracking-wider text-[#C084FC] uppercase sm:text-xs sm:whitespace-nowrap sm:shrink-0">
                        {mod.number}
                      </span>
                      <span className="text-sm font-semibold leading-snug text-white sm:text-lg">
                        {mod.title}
                      </span>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A855F7]/25 bg-[#120C21] text-zinc-300 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 border-[#C084FC]/60 text-[#E9D5FF]' : ''
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#A855F7]/20 px-4 pt-3.5 pb-5 sm:px-7 sm:pt-4 sm:pb-6">
                      <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                        {mod.summary}
                      </p>
                      <ul className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-2.5">
                        {mod.keyTopics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 rounded-xl border border-[#A855F7]/15 bg-[#06030D]/90 p-3 text-xs leading-relaxed text-zinc-300 sm:p-3.5 sm:text-sm"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secção 8 – O Que Torna Esta Estratégia Diferente? */}
      <section className="border-b border-[#A855F7]/20 bg-[#080510] py-14 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C084FC] uppercase sm:text-xs">
              Comparativo Estratégico
            </p>
            <h2 className="font-display mt-3 text-2xl font-semibold leading-tight text-white sm:text-4xl">
              Deixar de depender da sorte e começar a{' '}
              <span className="neon-gradient-text">trabalhar com estratégia.</span>
            </h2>
            <div className="neon-divider mx-auto mt-5 w-28 sm:mt-6 sm:w-32" />
          </div>

          <div className="mt-9 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-2">
            <div className="legacy-card rounded-2xl p-6 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
                Sem Método
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold text-zinc-200 sm:text-2xl">
                SEM ESTRATÉGIA
              </h3>
              <ul className="mt-5 space-y-3.5 border-t border-white/10 pt-5 sm:mt-6 sm:space-y-4 sm:pt-6">
                {COMPARISON_WITHOUT_STRATEGY.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-zinc-400 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-zinc-400">
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="legacy-card-neon rounded-2xl p-6 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
                Fórmula de Lançamento
              </p>
              <h3 className="font-display mt-2 text-xl font-semibold text-white sm:text-2xl">
                COM ESTRATÉGIA
              </h3>
              <ul className="mt-5 space-y-3.5 border-t border-[#A855F7]/25 pt-5 sm:mt-6 sm:space-y-4 sm:pt-6">
                {COMPARISON_WITH_STRATEGY.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-zinc-100 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#C084FC]/50 bg-[#A855F7]/20 text-[#E9D5FF]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
