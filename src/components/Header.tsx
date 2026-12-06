import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COURSE_CTA_URL } from '../data/courseContent';

interface HeaderProps {
  onNavigateSection: (sectionId: string) => void;
  ctaUrl?: string;
}

const NAV_LINKS = [
  { id: 'o-curso', label: 'O Curso' },
  { id: 'o-metodo', label: 'O Método' },
  { id: 'modulos', label: 'Módulos' },
  { id: 'sobre-o-curso', label: 'Sobre o Curso' },
  { id: 'perguntas-frequentes', label: 'Perguntas Frequentes' },
];

export function Header({
  onNavigateSection,
  ctaUrl = COURSE_CTA_URL,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#A855F7]/20 bg-[#05030A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:gap-6 lg:px-8 xl:gap-8">
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('topo');
          }}
          className="font-display min-w-0 truncate text-xs font-semibold tracking-wide text-[#F5F3FF] transition-colors hover:text-[#C084FC] sm:text-sm xl:text-base"
        >
          6 EM 7 – FÓRMULA DE LANÇAMENTO
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 text-[13px] font-medium text-zinc-300 transition-colors hover:text-[#C084FC] whitespace-nowrap shrink-0 xl:text-sm after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#A855F7] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="purple-cta-button hidden rounded-lg px-3.5 py-2 text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0 sm:inline-flex xl:px-4 xl:text-xs"
          >
            QUERO ACEDER AO CURSO
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#A855F7]/30 bg-[#120C21]/80 text-zinc-100 transition-colors hover:border-[#C084FC]/60 hover:text-[#E9D5FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#A855F7]/25 bg-[#080411]/98 px-4 pt-3 pb-5 shadow-2xl lg:hidden">
          <nav aria-label="Menu móvel" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-[#A855F7]/15 hover:text-[#E9D5FF]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="purple-cta-button mt-3 flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-center text-xs font-bold tracking-wide"
            >
              QUERO ACEDER AO CURSO
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
