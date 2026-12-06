import { useState } from 'react';
import { ArrowRight, Check, MonitorPlay, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSETS,
  COURSE_CTA_URL,
  HERO_BENEFITS,
  PRESENTATION_VIDEO_ID,
} from '../data/courseContent';
import { MediaFrame } from './MediaFrame';

interface HeroSectionProps {
  ctaUrl?: string;
  onOpenMembersInfo: () => void;
}

export function HeroSection({
  ctaUrl = COURSE_CTA_URL,
  onOpenMembersInfo,
}: HeroSectionProps) {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#A855F7]/20 bg-[#05030A] pt-20 pb-14 sm:pt-28 sm:pb-24"
    >
      {/* Iluminação neon roxa cinematográfica */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(168,85,247,0.28),rgba(88,28,135,0.12)_48%,transparent_75%)] sm:h-[720px]"
      />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mx-auto flex max-w-2xl items-center justify-center gap-3 sm:gap-4">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#A855F7]/70 sm:block" />
            <p className="text-[10px] font-semibold leading-snug tracking-[0.14em] text-[#C084FC] uppercase sm:text-xs sm:tracking-[0.2em]">
              Formação em Marketing Digital e Lançamentos Estratégicos
            </p>
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#A855F7]/70 sm:block" />
          </div>

          <h1 className="font-hero-arial mx-auto mt-4 max-w-4xl text-[1.65rem] leading-[1.16] tracking-tight text-white sm:mt-5 sm:text-[clamp(2.25rem,4.5vw,3.6rem)] sm:leading-[1.12]">
            O método para fazer mais{' '}
            <span className="neon-gradient-text">6 DIGITOS EM 7 dias</span> com a
            internet
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:mt-5 sm:text-lg">
            Aprende a construir uma audiência, desenvolver ofertas irresistíveis e
            aplicar estratégias de lançamento para vender produtos e serviços pela
            internet.
          </p>
        </motion.div>

        {/* Moldura Central VSL com Capa Enviada + Reprodução Imediata */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-4xl sm:mt-9"
        >
          <div className="legacy-card-neon relative overflow-hidden rounded-2xl p-1 sm:rounded-3xl sm:p-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#07040E] sm:rounded-2xl">
              {isPlayingVideo ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${PRESENTATION_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                  title="Apresentação – 6 em 7 Fórmula de Lançamento"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <>
                  <MediaFrame
                    src={ASSETS.heroStudio}
                    alt="Apresentação do método 6 em 7 – Fórmula de Lançamento"
                    priority
                    className="h-full w-full"
                    imgClassName="object-cover object-[50%_20%]"
                    scrimClassName="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05030A]/85 via-[#0F061E]/25 to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(true)}
                    aria-label="Reproduzir vídeo de apresentação aqui na página"
                    className="group absolute inset-0 flex flex-col items-center justify-end gap-2.5 p-3 pb-4 text-center transition-colors hover:bg-[#1E0B3B]/15 sm:justify-center sm:gap-3.5 sm:p-4"
                  >
                    <span className="flex h-13 w-13 items-center justify-center rounded-full border border-[#C084FC]/80 bg-gradient-to-br from-[#9333EA] via-[#4C1D95] to-[#090510] text-white shadow-[0_0_40px_rgba(168,85,247,0.7)] transition-transform duration-200 group-hover:scale-105 sm:h-20 sm:w-20">
                      <Play
                        className="ml-0.5 h-6 w-6 fill-current sm:ml-1 sm:h-8 sm:w-8"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="rounded-lg border border-[#C084FC]/45 bg-[#090512]/90 px-3 py-1 text-[10px] font-semibold tracking-wide text-[#F3E8FF] shadow-[0_0_24px_rgba(168,85,247,0.3)] backdrop-blur-sm sm:px-4 sm:py-1.5 sm:text-xs">
                      CLICA PARA ASSISTIR À APRESENTAÇÃO
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 3 Benefícios principais */}
          <ul className="mx-auto mt-6 grid max-w-4xl gap-2.5 text-left sm:mt-7 sm:grid-cols-3 sm:gap-3">
            {HERO_BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="legacy-card flex items-start gap-3 rounded-xl px-4 py-3 text-xs font-medium text-zinc-100 sm:py-3.5 sm:text-sm"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#A855F7]/50 bg-[#A855F7]/20 text-[#E9D5FF]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>

          {/* Botão Principal Roxo com Gradiente Preto */}
          <div className="mt-7 flex flex-col items-center sm:mt-9">
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="purple-cta-button inline-flex min-h-13 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 text-center text-xs font-bold leading-snug tracking-wide sm:min-h-14 sm:w-auto sm:gap-3 sm:px-10 sm:py-4 sm:text-base sm:whitespace-nowrap"
            >
              <span>QUERO DOMINAR A FÓRMULA DE LANÇAMENTO</span>
              <ArrowRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs text-zinc-400">
              <button
                type="button"
                onClick={onOpenMembersInfo}
                className="inline-flex items-center gap-2 font-medium text-zinc-300 transition-colors hover:text-[#C084FC]"
              >
                <MonitorPlay className="h-4 w-4 shrink-0 text-[#A855F7]" aria-hidden="true" />
                <span>Curso disponível na plataforma de membros</span>
              </button>
              <span aria-hidden="true" className="hidden text-zinc-600 sm:inline">
                ·
              </span>
              <span className="w-full text-center sm:w-auto">
                Acesso digital estruturado em 12 módulos
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
