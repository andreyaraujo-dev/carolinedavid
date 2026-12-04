export type Shot = {
  src: string;
  alt: string;
};

export type CaseStudy = {
  /** Frase de abertura, logo abaixo do nome na página de case. */
  lead: string;
  segment: string;
  deliverables: string[];
  challenge: string;
  solution: string;
  /** Legenda da seção de aplicações. */
  applicationNote: string;
  /**
   * Ano do projeto. Opcional: enquanto não for preenchido, o campo
   * simplesmente não aparece na página.
   */
  year?: string;
};

export type Project = {
  id: string;
  name: string;
  tag: string;
  /** Resumo curto usado no card. */
  teaser: string;
  /** Texto completo usado no modal. */
  blurb: string;
  shots: Shot[];
  /** Cores da marca do cliente, mostradas como chips. */
  palette?: string[];
  /** Cor de fundo do cabeçalho do modal. */
  modalBg: string;
  /** Cor do texto sobre `modalBg` — precisa ter contraste suficiente. */
  modalFg: string;
  /** Cor do rótulo (tag) sobre `modalBg`. */
  modalTagFg: string;
  /** Preenchido só nas identidades visuais: habilita a página /case/:id. */
  caseStudy?: CaseStudy;
};

const shots = (dir: string, count: number, alt: string): Shot[] =>
  Array.from({ length: count }, (_, i) => ({
    src: `/${dir}/${i + 1}.png`,
    alt: `${alt} — peça ${i + 1}`,
  }));

/* ---------------------------------------------------------------- */
/* Identidades visuais                                               */
/* ---------------------------------------------------------------- */

export const AUREA: Project = {
  id: 'aurea',
  name: 'Aurea Acessórios',
  tag: 'Identidade visual',
  teaser:
    'Semijoias. Um monograma entrelaçado e uma paleta terrosa para sustentar a promessa de peça durável, não de bijuteria.',
  blurb:
    'Semijoias. Monograma entrelaçado, serifa de contraste alto e paleta terrosa para sustentar a promessa de peça durável. A marca aparece em etiqueta, caixa e cartão-presente sem perder a leveza.',
  shots: [
    { src: '/aurea/1.png', alt: 'Logotipo Aurea Acessórios sobre foto de pulseiras' },
    { src: '/aurea/2.png', alt: 'Variação do logotipo Aurea Acessórios' },
    { src: '/aurea/3.png', alt: 'Caixa e cartão-presente da Aurea Acessórios' },
  ],
  palette: ['#7A4B1E', '#C6A87C', '#EFE7DC'],
  modalBg: '#EFE7DC',
  modalFg: '#3A2410',
  modalTagFg: '#7A4B1E',
  caseStudy: {
    lead: 'Semijoias que precisavam parecer joia de verdade, não bijuteria de quiosque.',
    segment: 'Semijoias e acessórios',
    deliverables: ['Logotipo e monograma', 'Paleta', 'Embalagem', 'Cartão-presente'],
    challenge:
      'Semijoia tem um problema de percepção: a cliente precisa acreditar que a peça dura. A concorrência resolvia isso com rosa claro e letra fina, o que empurrava a marca justamente para o território da bijuteria barata.',
    solution:
      'Um monograma que entrelaça as letras numa única linha contínua, em serifa de contraste alto, sobre uma paleta terrosa de bronze e areia. A marca assina a etiqueta, a caixa e o cartão sem competir com a peça que está dentro.',
    applicationNote:
      'A embalagem é parte do produto: quem compra semijoia compra também o momento de abrir a caixa.',
  },
};

export const DOCIE: Project = {
  id: 'docie',
  name: 'Dociê Confeitaria',
  tag: 'Identidade visual · Embalagem',
  teaser:
    'Confeitaria artesanal. Serifa alta com um coração escondido no acento, vermelho-cereja e creme — doce sem ser infantil.',
  blurb:
    'Confeitaria artesanal. Serifa alta com um coração escondido no circunflexo do “ê” — o detalhe que as pessoas descobrem sozinhas e contam para alguém. Vermelho-cereja saturado contra creme, sem meio-termo.',
  shots: [
    { src: '/docie/1.png', alt: 'Logotipo Dociê sobre chantilly com cereja' },
    { src: '/docie/2.png', alt: 'Aplicação da marca Dociê' },
    { src: '/docie/3.png', alt: 'Sacola de papel com a marca Dociê' },
    { src: '/docie/4.png', alt: 'Aplicação impressa da marca Dociê' },
  ],
  palette: ['#E8432A', '#F3EDE1', '#9E1B1B'],
  modalBg: '#EF512C',
  modalFg: '#FFFCF4',
  modalTagFg: '#FFE7DF',
  caseStudy: {
    lead: 'Confeitaria artesanal que queria parecer presente de loja boa, não doce de vitrine.',
    segment: 'Confeitaria artesanal',
    deliverables: ['Logotipo', 'Paleta', 'Embalagem', 'Sacola'],
    challenge:
      'Toda confeitaria artesanal da região usava letra cursiva, bege e um cupcake desenhado. A Dociê precisava ser reconhecível a três metros de distância — no balcão e no feed.',
    solution:
      'Uma serifa alta de contraste forte, com um coração escondido no circunflexo do “ê”: o detalhe que as pessoas descobrem sozinhas e contam para alguém. Vermelho-cereja saturado contra creme, sem meio-termo.',
    applicationNote:
      'A embalagem carrega o logotipo em tamanho grande e nada mais. Quem sai com a sacola vira mídia andando.',
  },
};

export const NOMA: Project = {
  id: 'noma',
  name: 'noma café',
  tag: 'Identidade visual',
  teaser:
    'Cafeteria de bairro. Letras gordas e arredondadas em azul-sereno com um script manuscrito: acolhedor, nada rústico-genérico.',
  blurb:
    'Cafeteria de bairro. Letras gordas e arredondadas em azul-sereno com um script manuscrito e um grão de café como símbolo. Acolhedor sem cair no rústico-genérico de toda cafeteria.',
  shots: [
    { src: '/noma/1.png', alt: 'Logotipo noma café sobre balcão de cafeteria' },
    { src: '/noma/2.png', alt: 'Variação da marca noma café' },
  ],
  palette: ['#9FB6C4', '#F7E2A8', '#6B4A33'],
  modalBg: '#9FB6C4',
  modalFg: '#17262E',
  modalTagFg: '#3C5665',
  caseStudy: {
    lead: 'Cafeteria de bairro disputando atenção com rede grande, sem virar mais uma de madeira e juta.',
    segment: 'Cafeteria',
    deliverables: ['Logotipo', 'Símbolo', 'Paleta', 'Aplicações'],
    challenge:
      'Cafeteria independente precisa parecer acolhedora e contemporânea ao mesmo tempo. O caminho fácil — marrom, madeira, juta e serifa rústica — é o mesmo de todas as outras, e some no meio delas.',
    solution:
      'Letras gordas e arredondadas em azul-sereno, atravessadas por um script manuscrito na palavra “café”. Dois grãos fazem as vezes de símbolo. A paleta fria contra o amarelo-manteiga tira a marca do clichê marrom sem perder o calor.',
    applicationNote:
      'A marca foi desenhada para funcionar grande na fachada e pequena no copo, que é onde ela circula.',
  },
};

export const IDENTITIES: Project[] = [AUREA, DOCIE, NOMA];

/* ---------------------------------------------------------------- */
/* Social media, agrupado por área                                   */
/* ---------------------------------------------------------------- */

export const VIVA: Project = {
  id: 'viva',
  name: 'Viva Centro Optométrico',
  tag: 'Social media · Saúde e cuidado',
  teaser: 'Confiança clínica sem frieza.',
  blurb:
    'Posts, carrosséis e stories para fortalecer a presença digital da clínica. O conteúdo informa sobre saúde ocular transmitindo confiança e profissionalismo, sem parecer frio.',
  shots: shots('clinica-viva', 6, 'Post do Viva Centro Optométrico'),
  modalBg: '#DBE585',
  modalFg: '#140A10',
  modalTagFg: '#4A5214',
};

export const DOUTOR_LENTES: Project = {
  id: 'doutor-lentes',
  name: 'Doutor Lentes',
  tag: 'Social media · Saúde e cuidado',
  teaser: 'Lentes de contato explicadas sem jargão.',
  blurb:
    'Campanhas promocionais, conteúdos educativos e materiais de engajamento. O objetivo era comunicar os benefícios das lentes de contato de forma clara, moderna e acessível.',
  shots: shots('doutor-lentes', 5, 'Post do Doutor Lentes'),
  modalBg: '#DBE585',
  modalFg: '#140A10',
  modalTagFg: '#4A5214',
};

export const LIVIA: Project = {
  id: 'livia-meneses',
  name: 'Livia Meneses · Nutri',
  tag: 'Social media · Saúde e cuidado',
  teaser: 'Nutrição próxima, sem culpa.',
  blurb:
    'Presença digital acolhedora e profissional. Conteúdos informativos sobre nutrição, posts educativos e materiais visuais alinhados à identidade pessoal da profissional.',
  shots: shots('livia-meneses', 5, 'Post da Livia Meneses, nutricionista'),
  modalBg: '#F3C1DA',
  modalFg: '#140A10',
  modalTagFg: '#8A2457',
};

export const ACAMPS: Project = {
  id: 'acamps',
  name: "Acamp's",
  tag: 'Social media · Comunidade e eventos',
  teaser:
    'Campanha de inscrições para um acampamento jovem: convite, quebra de objeção e contagem regressiva.',
  blurb:
    'Campanha de inscrições para um acampamento jovem. Cada peça resolve uma etapa: o convite, a quebra da objeção “mas eu não conheço ninguém” e a contagem regressiva. Cor saturada, colagem e tipografia enorme.',
  shots: shots('acamps', 5, "Post do Acamp's"),
  modalBg: '#EF512C',
  modalFg: '#FFFCF4',
  modalTagFg: '#FFE7DF',
};

export type Area = {
  id: string;
  label: string;
  title: string;
  description: string;
  projects: Project[];
};

export const AREAS: Area[] = [
  {
    id: 'saude',
    label: 'Área 01',
    title: 'Saúde e cuidado',
    description:
      'Clínicas e profissionais de saúde. O trabalho aqui é equilibrar autoridade técnica e acolhimento: informação correta que não assusta.',
    projects: [VIVA, DOUTOR_LENTES, LIVIA],
  },
  {
    id: 'comunidade',
    label: 'Área 02',
    title: 'Comunidade e eventos',
    description:
      'Público jovem, feed disputado. Aqui a peça precisa gritar primeiro e explicar depois: cor saturada, colagem e tipografia enorme.',
    projects: [ACAMPS],
  },
];

export const ALL_PROJECTS: Project[] = [...IDENTITIES, VIVA, DOUTOR_LENTES, LIVIA, ACAMPS];

export const findProject = (id: string): Project | undefined =>
  ALL_PROJECTS.find((p) => p.id === id);

export const countLabel = (p: Project) =>
  `${p.shots.length} ${p.shots.length === 1 ? 'peça' : 'peças'}`;

export const areaCount = (area: Area) => {
  const pieces = area.projects.reduce((sum, p) => sum + p.shots.length, 0);
  const projects = area.projects.length;
  return `${projects} ${projects === 1 ? 'projeto' : 'projetos'} · ${pieces} ${
    pieces === 1 ? 'peça' : 'peças'
  }`;
};
