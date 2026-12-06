import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Lock,
  Mail,
  MessageCircle,
  MonitorPlay,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  COURSE_CTA_URL,
  COURSE_MODULES,
  DEFAULT_OFFER_CONFIG,
  METHOD_STEPS,
  SUPPORT_WHATSAPP_DISPLAY,
  SUPPORT_WHATSAPP_NUMBER,
} from '../data/courseContent';
import { ActiveModal, CourseOfferConfig, TestimonialItem } from '../types/course';

interface ActionModalsProps {
  activeModal: ActiveModal;
  onClose: () => void;
  config: CourseOfferConfig;
  onSaveConfig: (next: CourseOfferConfig) => void;
  onGoToOffer?: () => void;
  initialAdminTab?: 'offer' | 'testimonials';
}

function sanitizeSafeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function ActionModals({
  activeModal,
  onClose,
  config,
  onSaveConfig,
  onGoToOffer,
  initialAdminTab = 'offer',
}: ActionModalsProps) {
  // Support form state
  const [supportName, setSupportName] = useState('');
  const [supportEmail, setSupportEmail] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportError, setSupportError] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  // Admin configurator state
  const [adminTab, setAdminTab] = useState<'offer' | 'testimonials'>(initialAdminTab);
  const [draftConfig, setDraftConfig] = useState<CourseOfferConfig>(config);
  const [benefitsText, setBenefitsText] = useState(config.benefits.join('\n'));
  const [adminSavedBanner, setAdminSavedBanner] = useState(false);

  // New testimonial draft
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('');
  const [tQuote, setTQuote] = useState('');
  const [tResult, setTResult] = useState('');
  const [tPhoto, setTPhoto] = useState('');
  const [tError, setTError] = useState('');

  useEffect(() => {
    setAdminTab(initialAdminTab);
  }, [initialAdminTab, activeModal]);

  useEffect(() => {
    setDraftConfig(config);
    setBenefitsText(config.benefits.join('\n'));
    setSupportError('');
    setSupportSent(false);
    setAdminSavedBanner(false);
    setTError('');
  }, [activeModal, config]);

  useEffect(() => {
    if (!activeModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  const safeCheckoutUrl = sanitizeSafeHttpUrl(config.checkoutUrl) ?? COURSE_CTA_URL;
  const safeMemberUrl = sanitizeSafeHttpUrl(config.memberAreaUrl) ?? COURSE_CTA_URL;

  const buildWhatsAppSupportUrl = () => {
    const formattedMessage = [
      `Olá, equipa 6 em 7 – Fórmula de Lançamento!`,
      ``,
      `*Nome:* ${supportName.trim()}`,
      `*Email:* ${supportEmail.trim()}`,
      `*Mensagem:* ${supportMessage.trim()}`,
    ].join('\n');
    return `https://wa.me/${SUPPORT_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedMessage)}`;
  };

  const handleSupportSubmit = (event: FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (supportName.trim().length < 2) {
      setSupportError('Indica o teu nome.');
      return;
    }
    if (!emailPattern.test(supportEmail.trim())) {
      setSupportError('Indica um endereço de email válido para resposta.');
      return;
    }
    if (supportMessage.trim().length < 10) {
      setSupportError('Escreve uma mensagem com pelo menos 10 caracteres.');
      return;
    }
    setSupportError('');
    setSupportSent(true);

    const whatsappUrl = buildWhatsAppSupportUrl();
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveAdminOffer = (event: FormEvent) => {
    event.preventDefault();
    const parsedBenefits = benefitsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    onSaveConfig({
      ...draftConfig,
      benefits: parsedBenefits.length > 0 ? parsedBenefits : DEFAULT_OFFER_CONFIG.benefits,
    });
    setAdminSavedBanner(true);
  };

  const handleResetDefaults = () => {
    setDraftConfig(DEFAULT_OFFER_CONFIG);
    setBenefitsText(DEFAULT_OFFER_CONFIG.benefits.join('\n'));
    onSaveConfig(DEFAULT_OFFER_CONFIG);
    setAdminSavedBanner(true);
  };

  const handleAddTestimonial = (event: FormEvent) => {
    event.preventDefault();
    if (tName.trim().length < 2 || tRole.trim().length < 2 || tQuote.trim().length < 10) {
      setTError('Preenche o nome, contexto e testemunho autorizado do aluno.');
      return;
    }
    const newItem: TestimonialItem = {
      id: `test-${Date.now()}`,
      name: tName.trim(),
      roleOrContext: tRole.trim(),
      quote: tQuote.trim(),
      verifiedResult: tResult.trim() || undefined,
      photoUrl: sanitizeSafeHttpUrl(tPhoto) ?? undefined,
    };
    const updated: CourseOfferConfig = {
      ...draftConfig,
      testimonials: [...draftConfig.testimonials, newItem],
    };
    setDraftConfig(updated);
    onSaveConfig(updated);
    setTName('');
    setTRole('');
    setTQuote('');
    setTResult('');
    setTPhoto('');
    setTError('');
    setAdminSavedBanner(true);
  };

  const handleRemoveTestimonial = (id: string) => {
    const updated: CourseOfferConfig = {
      ...draftConfig,
      testimonials: draftConfig.testimonials.filter((item) => item.id !== id),
    };
    setDraftConfig(updated);
    onSaveConfig(updated);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="legacy-card-neon relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 text-zinc-100 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-lg border border-[#A855F7]/25 bg-[#120C21] text-zinc-300 transition-colors hover:border-[#C084FC]/60 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* CHECKOUT MODAL */}
        {activeModal === 'checkout' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Inscrição e Acesso
            </p>
            <h2 className="font-display mt-2 pr-10 text-2xl font-semibold text-white sm:text-3xl">
              {config.courseName}
            </h2>

            <div className="mt-5 rounded-xl border border-[#A855F7]/25 bg-[#07040E] p-4 sm:p-5">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <span className="text-xs font-medium tracking-wider text-zinc-400 uppercase">
                  Investimento Configurado
                </span>
                <span className="font-display neon-gradient-text text-xl font-semibold">
                  {config.priceDisplay}
                </span>
              </div>
              <p className="mt-2 text-xs text-zinc-400">{config.accessConditions}</p>
            </div>

            <div className="mt-6 space-y-5">
              <p className="text-sm leading-relaxed text-zinc-300">
                Clica abaixo para aceder diretamente à página oficial do curso e
                concluir a tua inscrição.
              </p>
              <a
                href={safeCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="purple-cta-button flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold tracking-wide"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>ACEDER AO CURSO AGORA</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* ADMIN CONFIGURATOR MODAL */}
        {activeModal === 'admin' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Administração da Oferta
            </p>
            <h2 className="font-display mt-2 pr-10 text-2xl font-semibold text-white">
              Configurador Comercial e Depoimentos
            </h2>

            <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#A855F7]/25 bg-[#07040E] p-1">
              <button
                type="button"
                onClick={() => setAdminTab('offer')}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  adminTab === 'offer'
                    ? 'purple-cta-button'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Oferta, Preço e Ligações
              </button>
              <button
                type="button"
                onClick={() => setAdminTab('testimonials')}
                className={`flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  adminTab === 'testimonials'
                    ? 'purple-cta-button'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Depoimentos Autorizados ({draftConfig.testimonials.length})
              </button>
            </div>

            {adminSavedBanner && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#C084FC]/45 bg-[#A855F7]/15 px-4 py-2.5 text-xs font-medium text-[#F3E8FF]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Alterações guardadas e aplicadas à página em tempo real.</span>
              </div>
            )}

            {adminTab === 'offer' ? (
              <form onSubmit={handleSaveAdminOffer} className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-price"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Preço exibido
                    </label>
                    <input
                      id="adm-price"
                      type="text"
                      value={draftConfig.priceDisplay}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, priceDisplay: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-support"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email de suporte
                    </label>
                    <input
                      id="adm-support"
                      type="email"
                      value={draftConfig.supportEmail}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, supportEmail: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-payment-note"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Nota de pagamento
                  </label>
                  <input
                    id="adm-payment-note"
                    type="text"
                    value={draftConfig.paymentNote}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, paymentNote: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-access"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Condições de acesso
                  </label>
                  <input
                    id="adm-access"
                    type="text"
                    value={draftConfig.accessConditions}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, accessConditions: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-guarantee"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Garantia configurada
                  </label>
                  <input
                    id="adm-guarantee"
                    type="text"
                    value={draftConfig.guaranteeText}
                    onChange={(e) =>
                      setDraftConfig({ ...draftConfig, guaranteeText: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-benefits"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Benefícios comerciais (um por linha)
                  </label>
                  <textarea
                    id="adm-benefits"
                    rows={4}
                    value={benefitsText}
                    onChange={(e) => setBenefitsText(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-checkout-url"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      URL do sistema de checkout
                    </label>
                    <input
                      id="adm-checkout-url"
                      type="url"
                      value={draftConfig.checkoutUrl}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, checkoutUrl: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="adm-members-url"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      URL da área de membros
                    </label>
                    <input
                      id="adm-members-url"
                      type="url"
                      value={draftConfig.memberAreaUrl}
                      onChange={(e) =>
                        setDraftConfig({ ...draftConfig, memberAreaUrl: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-3.5 py-2.5 text-sm text-white focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:border-white/30"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repor valores padrão</span>
                  </button>
                  <button
                    type="submit"
                    className="purple-cta-button rounded-xl px-6 py-2.5 text-xs font-bold tracking-wide"
                  >
                    Guardar Configurações
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-5 space-y-6">
                <form
                  onSubmit={handleAddTestimonial}
                  className="space-y-3 rounded-xl border border-[#A855F7]/25 bg-[#07040E] p-4"
                >
                  <p className="text-xs font-semibold tracking-wider text-[#C084FC] uppercase">
                    Adicionar Depoimento Real e Autorizado
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={tName}
                      onChange={(e) => setTName(e.target.value)}
                      placeholder="Nome completo do aluno"
                      className="rounded-lg border border-[#A855F7]/25 bg-[#0C0818] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={tRole}
                      onChange={(e) => setTRole(e.target.value)}
                      placeholder="Área ou projeto (ex: Formadora Digital)"
                      className="rounded-lg border border-[#A855F7]/25 bg-[#0C0818] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={tQuote}
                    onChange={(e) => setTQuote(e.target.value)}
                    placeholder="Testemunho autorizado do aluno..."
                    className="w-full rounded-lg border border-[#A855F7]/25 bg-[#0C0818] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={tResult}
                      onChange={(e) => setTResult(e.target.value)}
                      placeholder="Resultado comprovado (opcional)"
                      className="rounded-lg border border-[#A855F7]/25 bg-[#0C0818] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                    />
                    <input
                      type="url"
                      value={tPhoto}
                      onChange={(e) => setTPhoto(e.target.value)}
                      placeholder="URL da foto (opcional)"
                      className="rounded-lg border border-[#A855F7]/25 bg-[#0C0818] px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                    />
                  </div>
                  {tError && <p className="text-xs text-amber-400">{tError}</p>}
                  <button
                    type="submit"
                    className="purple-cta-button inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Publicar Depoimento Autorizado</span>
                  </button>
                </form>

                {draftConfig.testimonials.length > 0 && (
                  <div className="space-y-2.5">
                    {draftConfig.testimonials.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start justify-between gap-4 rounded-xl border border-[#A855F7]/20 bg-[#07040E] p-3.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {item.name} ·{' '}
                            <span className="font-normal text-zinc-400">
                              {item.roleOrContext}
                            </span>
                          </p>
                          <p className="mt-1 text-xs text-zinc-300">{item.quote}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveTestimonial(item.id)}
                          aria-label={`Remover depoimento de ${item.name}`}
                          className="rounded-lg border border-white/10 p-2 text-zinc-400 hover:border-red-500/40 hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* MEMBERS PLATFORM MODAL */}
        {activeModal === 'members' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Acesso Digital
            </p>
            <h2 className="font-display mt-2 pr-10 text-2xl font-semibold text-white">
              Plataforma de Membros
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              Todos os {COURSE_MODULES.length} módulos do curso{' '}
              <strong>{config.courseName}</strong> estão organizados na plataforma de
              membros com acesso responsivo para computador, tablet e telemóvel.
            </p>
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#A855F7]/25 bg-[#07040E] p-4">
              <MonitorPlay
                className="mt-0.5 h-5 w-5 shrink-0 text-[#A855F7]"
                aria-hidden="true"
              />
              <div className="text-xs leading-relaxed text-zinc-300">
                Acesso direto disponível através do portal oficial do curso.
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={safeMemberUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="purple-cta-button inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold tracking-wide"
              >
                <span>ACEDER À ÁREA DE MEMBROS</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        {/* SUPPORT MODAL */}
        {activeModal === 'support' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Atendimento via WhatsApp
            </p>
            <h2 className="font-display mt-2 pr-10 text-2xl font-semibold text-white">
              Contactos e Suporte
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-300">
              <a
                href={`https://wa.me/${SUPPORT_WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#C084FC] underline-offset-4 hover:underline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp: {SUPPORT_WHATSAPP_DISPLAY}</span>
              </a>
              <span aria-hidden="true" className="text-zinc-600">
                ·
              </span>
              <a
                href={`mailto:${config.supportEmail}`}
                className="inline-flex items-center gap-1.5 font-medium text-zinc-300 underline-offset-4 hover:text-[#C084FC] hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{config.supportEmail}</span>
              </a>
            </div>

            {supportSent ? (
              <div className="mt-6 rounded-xl border border-[#C084FC]/40 bg-[#140A24] p-5 text-center">
                <CheckCircle2
                  className="mx-auto h-8 w-8 text-[#C084FC]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-semibold text-white">
                  Mensagem pronta para o WhatsApp ({SUPPORT_WHATSAPP_DISPLAY})
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  Caso o WhatsApp não tenha aberto automaticamente, clica no botão
                  abaixo para enviar a tua mensagem diretamente.
                </p>
                <a
                  href={buildWhatsAppSupportUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="purple-cta-button mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold tracking-wide"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ABRIR NO WHATSAPP ({SUPPORT_WHATSAPP_DISPLAY})</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="mt-5 space-y-4">
                <input
                  type="text"
                  value={supportName}
                  onChange={(e) => setSupportName(e.target.value)}
                  placeholder="O teu nome"
                  className="w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                />
                <input
                  type="email"
                  value={supportEmail}
                  onChange={(e) => setSupportEmail(e.target.value)}
                  placeholder="O teu email"
                  className="w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                />
                <textarea
                  rows={4}
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  placeholder="Escreve a tua dúvida sobre o curso ou inscrição..."
                  className="w-full rounded-xl border border-[#A855F7]/25 bg-[#07040E] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#C084FC] focus:outline-none"
                />
                {supportError && (
                  <p className="text-xs font-medium text-amber-400">{supportError}</p>
                )}
                <button
                  type="submit"
                  className="purple-cta-button flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-xs font-bold tracking-wide sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ENVIAR MENSAGEM PARA WHATSAPP</span>
                </button>
              </form>
            )}
          </div>
        )}

        {/* TERMS MODAL */}
        {activeModal === 'terms' && (
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Documento Legal
            </p>
            <h2 className="font-display pr-10 text-2xl font-semibold text-white">
              Termos e Condições
            </h2>
            <p>
              A inscrição no curso <strong>{config.courseName}</strong> confere acesso
              pessoal e intransmissível aos conteúdos educativos disponibilizados na
              plataforma de membros, segundo as condições comerciais vigentes no momento
              da aquisição.
            </p>
            <p>
              Todo o material pedagógico destina-se exclusivamente ao estudo individual do
              aluno, não sendo permitida a reprodução, redistribuição ou partilha de
              credenciais de acesso.
            </p>
            <p>
              Os resultados obtidos com a aplicação das estratégias ensinadas variam de
              pessoa para pessoa, dependendo da dedicação, do nicho de mercado, da
              qualidade da execução e de fatores externos ao controlo da formação.
            </p>
          </div>
        )}

        {/* PRIVACY MODAL */}
        {activeModal === 'privacy' && (
          <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Proteção de Dados
            </p>
            <h2 className="font-display pr-10 text-2xl font-semibold text-white">
              Política de Privacidade
            </h2>
            <p>
              Os dados pessoais recolhidos durante processos de contacto ou inscrição
              (nome e endereço de email) são utilizados estritamente para viabilizar o
              suporte ao aluno, processar o acesso à plataforma de membros e cumprir
              obrigações legais aplicáveis.
            </p>
            <p>
              Não comercializamos nem cedemos dados pessoais a terceiros alheios à
              operação técnica de checkout e entrega dos conteúdos digitais.
            </p>
            <p>
              Para solicitar a consulta, retificação ou eliminação dos teus dados,
              contacta o suporte através de <strong>{config.supportEmail}</strong>.
            </p>
          </div>
        )}

        {/* PRESENTATION / METHOD OVERVIEW MODAL */}
        {activeModal === 'presentation' && (
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-[#C084FC] uppercase">
              Visão Geral da Formação
            </p>
            <h2 className="font-display mt-2 pr-10 text-2xl font-semibold text-white">
              Estrutura da Fórmula de Lançamento
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              O curso encontra-se organizado em {COURSE_MODULES.length} módulos
              progressivos distribuídos pelas quatro etapas centrais do método:
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {METHOD_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl border border-[#A855F7]/30 bg-[#07040E] p-4"
                >
                  <p className="font-mono-tabular text-xs font-semibold text-[#C084FC]">
                    {step.number} – {step.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#A855F7]/20 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:border-white/30"
              >
                Continuar a ler a página
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToOffer?.();
                }}
                className="purple-cta-button rounded-xl px-5 py-2.5 text-xs font-bold tracking-wide"
              >
                VER OFERTA E ACESSO
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
