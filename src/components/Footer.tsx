import { ActiveModal } from '../types/course';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

export function Footer({ onNavigateSection, onOpenModal }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#040208] py-10 text-sm text-zinc-400 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-[#A855F7]/20 pb-8 sm:gap-10 sm:pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#topo"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('topo');
              }}
              className="font-display text-lg font-semibold tracking-wide text-white transition-colors hover:text-[#C084FC]"
            >
              6 EM 7 – FÓRMULA DE LANÇAMENTO
            </a>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              Formação em Marketing Digital e Lançamentos Estratégicos estruturada para
              compreender e aplicar processos completos de criação, atração, conversão e
              escala de produtos digitais.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C084FC] uppercase">
              Navegação
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="#o-curso"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('o-curso');
                  }}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  O Curso
                </a>
              </li>
              <li>
                <a
                  href="#o-metodo"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('o-metodo');
                  }}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  O Método
                </a>
              </li>
              <li>
                <a
                  href="#modulos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('modulos');
                  }}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Módulos
                </a>
              </li>
              <li>
                <a
                  href="#sobre-o-curso"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('sobre-o-curso');
                  }}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Sobre o Curso
                </a>
              </li>
              <li>
                <a
                  href="#perguntas-frequentes"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('perguntas-frequentes');
                  }}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C084FC] uppercase">
              Suporte e Documentação
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('support')}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Contactos e Suporte
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('members')}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Plataforma de Membros
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('terms')}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Termos e Condições
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('privacy')}
                  className="transition-colors hover:text-[#E9D5FF]"
                >
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal('admin')}
                  className="text-zinc-500 transition-colors hover:text-[#C084FC]"
                >
                  Painel do Administrador (Oferta)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} 6 em 7 – Fórmula de Lançamento. Todos os direitos
            reservados.
          </p>
          <p>
            Resultados comerciais dependem da aplicação individual, do mercado e da
            execução de cada projeto.
          </p>
        </div>
      </div>
    </footer>
  );
}
