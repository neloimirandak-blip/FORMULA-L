import { CourseModule, CourseOfferConfig, FaqItem, MethodStep } from '../types/course';

export const COURSE_CTA_URL = 'https://o-movimento.pages.dev/cursos/cnt-af825cca';
export const PRESENTATION_VIDEO_ID = 'y9i8nHFvE5g';
export const SUPPORT_WHATSAPP_NUMBER = '244951154266';
export const SUPPORT_WHATSAPP_DISPLAY = '951 154 266';

export const ASSETS = {
  heroStudio: '/assets/aistudio/images__37__7fad815b.jfif',
  offerEdition: '/src/assets/images/offer_course_edition_1796559381254.jpg',
  methodDesk: '/src/assets/images/method_strategy_desk_1796559381936.jpg',
  authorStage: '/src/assets/images/author_stage_keynote_1796559381328.jpg',
  closingHorizon: '/src/assets/images/closing_horizon_stage_1796559382151.jpg',
} as const;

export const HERO_BENEFITS: string[] = [
  'Aprende a estruturar lançamentos digitais.',
  'Descobre como transformar audiência em compradores.',
  'Desenvolve estratégias para escalar as tuas vendas.',
];

export const OFFER_PILLARS: { number: string; title: string; description: string }[] = [
  {
    number: '01',
    title: 'Estratégia de lançamento',
    description:
      'Planeamento sequencial de campanhas com etapas definidas antes, durante e após a abertura de vendas.',
  },
  {
    number: '02',
    title: 'Construção de audiência',
    description:
      'Atração consistente de pessoas genuinamente interessadas no tema do teu produto ou serviço digital.',
  },
  {
    number: '03',
    title: 'Copywriting e persuasão',
    description:
      'Comunicação clara que articula dores reais, benefícios concretos e argumentos lógicos de decisão.',
  },
  {
    number: '04',
    title: 'Criação de ofertas',
    description:
      'Estruturação de propostas de valor completas, alinhadas com o que o público procura resolver.',
  },
  {
    number: '05',
    title: 'Funis de vendas',
    description:
      'Organização de páginas, sequências de mensagens e pontos de contacto que conduzem até à compra.',
  },
  {
    number: '06',
    title: 'Conversão de clientes',
    description:
      'Processos objetivos para responder a dúvidas, reduzir fricções e transformar interessados em alunos ou clientes.',
  },
];

export const TARGET_AUDIENCE: { number: string; title: string; detail: string }[] = [
  {
    number: '01',
    title: 'Empreendedores que desejam vender produtos digitais',
    detail: 'Para quem procura estruturar um modelo comercial sólido e previsível na internet.',
  },
  {
    number: '02',
    title: 'Criadores de cursos e eBooks',
    detail: 'Para autores e formadores que já têm material produzido mas precisam de estratégia para vender.',
  },
  {
    number: '03',
    title: 'Especialistas que pretendem monetizar os seus conhecimentos',
    detail: 'Para profissionais de qualquer área que querem transformar experiência prática em formação.',
  },
  {
    number: '04',
    title: 'Pessoas que desejam iniciar um negócio online',
    detail: 'Para quem procura compreender os fundamentos antes de investir tempo e recursos.',
  },
  {
    number: '05',
    title: 'Profissionais de marketing e vendas',
    detail: 'Para estrategistas e gestores que pretendem dominar a arquitetura completa de lançamentos.',
  },
  {
    number: '06',
    title: 'Empresários que procuram novas estratégias de comercialização',
    detail: 'Para empresas que desejam adicionar canais digitais de aquisição e campanhas sazonais.',
  },
];

export const METHOD_STEPS: MethodStep[] = [
  {
    number: '01',
    title: 'CRIAR',
    description: 'Desenvolver um produto ou serviço que resolva um problema real.',
  },
  {
    number: '02',
    title: 'ATRAIR',
    description: 'Construir uma audiência e atrair pessoas interessadas na solução.',
  },
  {
    number: '03',
    title: 'CONVERTER',
    description: 'Preparar campanhas, apresentar ofertas e transformar interessados em compradores.',
  },
  {
    number: '04',
    title: 'ESCALAR',
    description: 'Analisar os resultados, otimizar as campanhas e melhorar o processo de vendas.',
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'mod-01',
    number: 'Módulo 01',
    title: 'Fundamentos da Fórmula de Lançamento',
    summary:
      'Visão global da estrutura de um lançamento digital, os seus pilares essenciais e o racional por trás da venda em janelas estratégicas.',
    keyTopics: [
      'Princípios base dos lançamentos digitais',
      'Diferença entre venda contínua e campanha de lançamento',
      'Ciclo completo de preparação e execução',
    ],
  },
  {
    id: 'mod-02',
    number: 'Módulo 02',
    title: 'Mentalidade e preparação para o mercado digital',
    summary:
      'Alinhamento de expectativas, disciplina de execução e postura estratégica para atuar de forma consistente no mercado online.',
    keyTopics: [
      'Compromisso com estudo e aplicação prática',
      'Gestão de foco durante a construção do projeto',
      'Leitura realista de metas e evolução por ciclos',
    ],
  },
  {
    id: 'mod-03',
    number: 'Módulo 03',
    title: 'Identificação do público-alvo e criação de audiência',
    summary:
      'Como definir com precisão quem pretendes ajudar e estruturar conteúdos para reunir potenciais clientes interessados.',
    keyTopics: [
      'Mapeamento de dores, desejos e objeções do público',
      'Posicionamento de mensagem e clareza de nicho',
      'Captação orgânica e paga de contactos qualificados',
    ],
  },
  {
    id: 'mod-04',
    number: 'Módulo 04',
    title: 'Construção e estruturação de produtos digitais',
    summary:
      'Organização pedagógica e comercial de cursos online, eBooks ou programas de acompanhamento orientados à resolução de problemas.',
    keyTopics: [
      'Definição da promessa e transformação do produto',
      'Desenho de currículo, formatos e entregáveis',
      'Validação inicial da proposta junto da audiência',
    ],
  },
  {
    id: 'mod-05',
    number: 'Módulo 05',
    title: 'Criação de ofertas irresistíveis',
    summary:
      'Como apresentar o teu produto de forma clara, destacando valor percebido, condições transparentes e motivos reais para decisão.',
    keyTopics: [
      'Componentes essenciais de uma oferta bem estruturada',
      'Clareza de benefícios vs. características técnicas',
      'Estruturação de condições comerciais adequadas ao público',
    ],
  },
  {
    id: 'mod-06',
    number: 'Módulo 06',
    title: 'Copywriting e comunicação persuasiva',
    summary:
      'Técnicas de escrita estratégica para páginas de vendas, mensagens e apresentações que comunicam valor sem exageros.',
    keyTopics: [
      'Estruturação de argumentos e narrativa de campanha',
      'Construção de títulos, subtítulos e chamadas para ação',
      'Resposta antecipada às principais dúvidas do comprador',
    ],
  },
  {
    id: 'mod-07',
    number: 'Módulo 07',
    title: 'Estratégias de pré-lançamento',
    summary:
      'Preparação e aquecimento da audiência antes da abertura comercial, gerando contexto, clareza e interesse genuíno.',
    keyTopics: [
      'Planeamento editorial de pré-lançamento',
      'Conteúdos educativos que demonstram autoridade',
      'Construção de antecipação para o momento da oferta',
    ],
  },
  {
    id: 'mod-08',
    number: 'Módulo 08',
    title: 'Criação de campanhas de lançamento',
    summary:
      'Coordenação prática do calendário de abertura, comunicação multicanal e acompanhamento diário durante o período ativo.',
    keyTopics: [
      'Cronograma completo de campanha de lançamento',
      'Alinhamento entre conteúdo, página de oferta e atendimento',
      'Gestão operacional durante a janela de inscrições',
    ],
  },
  {
    id: 'mod-09',
    number: 'Módulo 09',
    title: 'Funis de vendas e conversão',
    summary:
      'Arquitetura das páginas e etapas que conduzem o visitante desde o primeiro contacto até à conclusão da inscrição.',
    keyTopics: [
      'Página de captura, comunicação e página de vendas',
      'Eliminação de pontos de fricção no processo de compra',
      'Integração lógica entre funil e sistema de pagamento',
    ],
  },
  {
    id: 'mod-10',
    number: 'Módulo 10',
    title: 'Relacionamento e acompanhamento dos potenciais clientes',
    summary:
      'Estratégias de seguimento por email e canais de contacto para nutrir a relação e apoiar a tomada de decisão.',
    keyTopics: [
      'Sequências de acompanhamento pré e pós-evento',
      'Atendimento consultivo e esclarecimento de dúvidas',
      'Construção de confiança a médio e longo prazo',
    ],
  },
  {
    id: 'mod-11',
    number: 'Módulo 11',
    title: 'Análise de resultados e otimização',
    summary:
      'Leitura dos números reais de cada campanha para identificar gargalos, corrigir rotas e melhorar lançamentos futuros.',
    keyTopics: [
      'Indicadores-chave de audiência, cliques e conversão',
      'Diagnóstico pós-lançamento sem achismos',
      'Ajustes baseados em comportamento real do público',
    ],
  },
  {
    id: 'mod-12',
    number: 'Módulo 12',
    title: 'Escala e crescimento dos negócios digitais',
    summary:
      'Consolidação do processo para repetir campanhas com maior eficiência, ampliar alcance e estruturar crescimento sustentável.',
    keyTopics: [
      'Sistematização de processos e calendário anual',
      'Ampliação progressiva de tráfego e audiência',
      'Evolução do portfólio e retenção de alunos',
    ],
  },
];

export const COMPARISON_WITHOUT_STRATEGY: string[] = [
  'Publicar sem planeamento.',
  'Esperar que alguém compre.',
  'Criar ofertas sem conhecer o público.',
  'Não acompanhar os resultados.',
];

export const COMPARISON_WITH_STRATEGY: string[] = [
  'Planear campanhas.',
  'Preparar a audiência.',
  'Construir ofertas adequadas.',
  'Medir e otimizar as vendas.',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    question: 'O que é a Fórmula de Lançamento?',
    answer:
      'É uma metodologia estruturada de marketing digital focada em preparar uma audiência, apresentar valor educativo antes da venda e realizar campanhas organizadas para comercializar produtos ou serviços digitais.',
  },
  {
    id: 'faq-02',
    question: 'O que significa 6 em 7?',
    answer:
      'No contexto do mercado digital de língua portuguesa, "6 em 7" refere-se a um marco conceptual popularizado por Érico Rocha para descrever o objetivo de alcançar seis dígitos de faturação num período de sete dias através de um lançamento estruturado. Os resultados individuais dependem sempre da execução, do mercado e do produto de cada empreendedor.',
  },
  {
    id: 'faq-03',
    question: 'Preciso de ter um produto para começar?',
    answer:
      'Não necessariamente. Os módulos iniciais abordam a identificação do público-alvo e a construção e estruturação de produtos digitais para que possas desenvolver a tua proposta de forma orientada.',
  },
  {
    id: 'faq-04',
    question: 'O curso é indicado para iniciantes?',
    answer:
      'Sim, desde que exista disponibilidade para estudar os fundamentos com atenção e aplicar as etapas com disciplina. O percurso evolui dos conceitos base até à análise de resultados e escala.',
  },
  {
    id: 'faq-05',
    question: 'Posso aplicar as estratégias para vender eBooks?',
    answer:
      'Sim. A estrutura de construção de audiência, copywriting, oferta e funil de vendas pode ser adaptada tanto para eBooks como para outros formatos de publicação digital.',
  },
  {
    id: 'faq-06',
    question: 'Posso utilizar as estratégias para vender cursos online?',
    answer:
      'Sim. O método aborda especificamente a criação, posicionamento, pré-lançamento e lançamento de cursos online e programas de formação digital.',
  },
  {
    id: 'faq-07',
    question: 'Como funciona o acesso às aulas?',
    answer:
      'Após a conclusão da inscrição no sistema de checkout configurado, o acesso aos módulos é disponibilizado diretamente na plataforma de membros, permitindo estudar ao teu próprio ritmo a partir de computador, tablet ou telemóvel.',
  },
  {
    id: 'faq-08',
    question: 'Durante quanto tempo terei acesso?',
    answer:
      'O prazo e as condições de acesso são apresentados de forma transparente na secção da oferta abaixo, de acordo com a configuração definida pelo administrador do curso.',
  },
  {
    id: 'faq-09',
    question: 'Como posso realizar o pagamento?',
    answer:
      'Ao clicar em "QUERO ACEDER AO CURSO", serás encaminhado para o processo de inscrição e checkout configurado, onde podes consultar os métodos de pagamento disponíveis para a tua região.',
  },
];

export const DEFAULT_OFFER_CONFIG: CourseOfferConfig = {
  courseName: '6 em 7 – Fórmula de Lançamento',
  shortDescription:
    'Formação estruturada em 12 módulos para compreender e aplicar todo o ciclo de lançamento digital — da criação do produto à otimização de vendas.',
  priceDisplay: 'Sob consulta / Definido no checkout',
  paymentNote: 'Valor e opções de pagamento configuráveis pelo administrador.',
  accessConditions: 'Acesso digital à plataforma de membros conforme condições definidas no ato da inscrição.',
  guaranteeText: 'Condições de garantia configuráveis pelo administrador antes da publicação.',
  benefits: [
    'Acesso completo aos 12 módulos estruturados na plataforma de membros',
    'Guia sequencial da metodologia: Criar, Atrair, Converter e Escalar',
    'Estrutura prática para criação de produtos, ofertas e funis de lançamento',
    'Compatível com computador, tablet e telemóvel',
  ],
  checkoutUrl: COURSE_CTA_URL,
  memberAreaUrl: COURSE_CTA_URL,
  supportEmail: 'suporte@formuladelancamento-curso.com',
  testimonials: [
    {
      id: 'angola-01',
      name: 'Mateus Tchissola',
      roleOrContext: 'Luanda, Angola · Criador de Curso Digital',
      quote:
        'Durante meses tentei vender o meu conhecimento publicando todos os dias sem retorno. Quando estruturei o meu primeiro lançamento seguindo as etapas de pré-lançamento e oferta do 6 em 7, reuni o público certo e alcancei 6 dígitos em vendas logo nos primeiros 7 dias em Luanda.',
      verifiedResult: 'Primeiro 6 em 7 realizado em Luanda',
    },
    {
      id: 'angola-02',
      name: 'Neusa Kiala',
      roleOrContext: 'Benguela, Angola · Mentora e Autora de eBooks',
      quote:
        'Eu acreditava que precisava de dezenas de milhares de seguidores para vender pela internet. Ao aplicar o funil de atração, copywriting e acompanhamento por etapas, transformei o meu método numa mentoria digital e fiz o meu primeiro 6 em 7 com alunas de várias províncias.',
      verifiedResult: '6 dígitos em 7 dias com mentoria e eBooks',
    },
    {
      id: 'angola-03',
      name: 'Dário Baptista',
      roleOrContext: 'Huambo, Angola · Formador em Negócios Online',
      quote:
        'A maior mudança foi deixar de depender da sorte. Organizei a entrega do curso, aqueci a audiência antes de abrir as inscrições e fechei a campanha de 7 dias com resultados muito acima do que tinha conseguido nos seis meses anteriores.',
      verifiedResult: 'Campanha 6 em 7 validada no mercado angolano',
    },
  ],
};
