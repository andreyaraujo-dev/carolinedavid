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
    src: `/${dir}/${i + 1}.webp`,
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
    'Joias e semijoias. Um monograma em linha contínua e uma paleta terrosa, para a marca ter o mesmo acabamento das peças.',
  blurb:
    'Joias e semijoias. O monograma une o A e o U numa linha contínua, com uma estrela no lugar da haste — um detalhe que funciona sozinho em etiquetas, sacolas e fachada. A paleta terrosa de bronze e areia acompanha a peça sem disputar atenção com ela.',
  shots: [
    {
      src: '/aurea/1.webp',
      alt: 'Placa luminosa com o logotipo Aurea Acessórios na fachada',
    },
    { src: '/aurea/2.webp', alt: 'Monograma AU da Aurea sobre foto de colar' },
    { src: '/aurea/3.webp', alt: 'Caixa e cartão-presente da Aurea Acessórios' },
    { src: '/aurea/4.webp', alt: 'Sacola de algodão com o logotipo Aurea' },
    { src: '/aurea/5.webp', alt: 'Sacola com a padronagem do monograma Aurea' },
    { src: '/aurea/6.webp', alt: 'Sacola Aurea sobre poltrona de veludo' },
    { src: '/aurea/7.webp', alt: 'Logotipo Aurea sobre foto de pulseiras' },
  ],
  palette: ['#7A553A', '#C2A68E', '#F3E9D7'],
  modalBg: '#F3E9D7',
  modalFg: '#3B2719',
  modalTagFg: '#7A553A',
  caseStudy: {
    lead: 'Semijoias que precisavam transmitir, já no primeiro contato, o mesmo cuidado das peças.',
    segment: 'Joias e semijoias',
    deliverables: [
      'Logotipo e monograma',
      'Paleta',
      'Padronagem',
      'Embalagem e cartão',
      'Sacola',
      'Fachada',
    ],
    challenge:
      'Quem compra semijoia quer ter certeza de que a peça dura. A marca precisava passar essa confiança antes mesmo de a cliente tocar no produto — e, ao mesmo tempo, continuar leve e delicada como as peças.',
    solution:
      'Um monograma que entrelaça as letras numa única linha contínua, em serifa de contraste alto, com uma estrela como assinatura. A paleta terrosa de bronze e areia dá acabamento à etiqueta, à caixa e ao cartão sem competir com a joia.',
    applicationNote:
      'A embalagem faz parte da experiência: abrir a caixa também é parte do presente.',
  },
};

export const DOCIE: Project = {
  id: 'docie',
  name: 'Dociê Confeitaria',
  tag: 'Identidade visual · Embalagem',
  teaser:
    'Confeitaria artesanal. Serifa alta com um coração no acento, vermelho-cereja sobre creme: doce sem ser infantil.',
  blurb:
    'Confeitaria artesanal. A serifa alta guarda um coração no circunflexo do “ê” — um detalhe que as pessoas descobrem com calma e gostam de mostrar. O “d” sozinho vira símbolo para adesivos, copos e foto de perfil, e o vermelho-cereja sobre creme e rosa dá presença à marca no balcão e no feed.',
  shots: [
    { src: '/docie/1.webp', alt: 'Logotipo Dociê sobre chantilly com cereja' },
    { src: '/docie/2.webp', alt: 'Logotipo Dociê aplicado no balcão da confeitaria' },
    { src: '/docie/3.webp', alt: 'Placa da Dociê na fachada' },
    { src: '/docie/4.webp', alt: 'Adesivos da Dociê sobre embalagem de papel' },
    { src: '/docie/5.webp', alt: 'Copo de bebida gelada com a padronagem Dociê' },
    { src: '/docie/6.webp', alt: 'Copos de papel com a marca Dociê' },
    { src: '/docie/7.webp', alt: 'Sacola de papel da Dociê' },
  ],
  palette: ['#E34328', '#FFDDE8', '#F6F3DB'],
  modalBg: '#FFDDE8',
  modalFg: '#5C1206',
  modalTagFg: '#B52C17',
  caseStudy: {
    lead: 'Uma confeitaria artesanal que queria ser lembrada pelo nome, não só pelo doce.',
    segment: 'Confeitaria artesanal',
    deliverables: [
      'Logotipo e símbolo',
      'Paleta',
      'Padronagem',
      'Embalagem e sacola',
      'Copos e adesivos',
      'Fachada',
    ],
    challenge:
      'A Dociê vende no balcão e na rede social ao mesmo tempo. A marca precisava ser reconhecida de longe na vitrine e continuar legível num ícone de perfil, sem perder o ar artesanal que é o diferencial da casa.',
    solution:
      'Uma serifa alta de contraste forte, com um coração escondido no circunflexo do “ê”. O “d” isolado funciona como símbolo nos pontos pequenos. Vermelho-cereja, creme e rosa formam uma paleta que se sustenta tanto no papel quanto na tela.',
    applicationNote:
      'Copo, sacola e adesivo levam a marca para fora da loja: cada pedido continua circulando depois da compra.',
  },
};

export const NOMA: Project = {
  id: 'noma',
  name: 'noma café',
  tag: 'Identidade visual',
  teaser:
    'Cafeteria de bairro. Letras arredondadas em azul-sereno, script manuscrito e um grão de café: acolhedor e contemporâneo.',
  blurb:
    'Cafeteria de bairro. Letras cheias e arredondadas em azul-sereno, atravessadas por um script manuscrito na palavra “café”, com o grão como símbolo. O azul ao lado do amarelo-manteiga e do marrom mantém o calor da marca e lhe dá um território visual próprio.',
  shots: [
    {
      src: '/noma/1.webp',
      alt: 'Logotipo noma café sobre fundo marrom, ao lado de uma xícara',
    },
    { src: '/noma/2.webp', alt: 'Logotipo noma café aplicado no salão da cafeteria' },
    { src: '/noma/3.webp', alt: 'Fachada da noma café' },
    { src: '/noma/4.webp', alt: 'Copos de papel com a padronagem da noma café' },
    { src: '/noma/5.webp', alt: 'Copo noma café na máquina de espresso' },
    { src: '/noma/6.webp', alt: 'Embalagem de café em grãos da noma' },
    { src: '/noma/7.webp', alt: 'Papel personalizado da noma café sob um pão de canela' },
    { src: '/noma/8.webp', alt: 'Camiseta de uniforme com a marca noma café' },
  ],
  palette: ['#A2B5BB', '#FBE39D', '#522C1F', '#FAF6E9'],
  modalBg: '#A2B5BB',
  modalFg: '#522C1F',
  modalTagFg: '#2E3F46',
  caseStudy: {
    lead: 'Uma cafeteria de bairro que queria ser acolhedora e contemporânea ao mesmo tempo.',
    segment: 'Cafeteria',
    deliverables: [
      'Logotipo',
      'Símbolo',
      'Paleta',
      'Padronagem',
      'Copos e embalagem',
      'Fachada',
      'Uniforme',
    ],
    challenge:
      'Cafeteria independente precisa parecer próxima e atual na mesma medida. O repertório mais comum do segmento — madeira, juta e serifa rústica — já estava muito presente na região, e a noma queria um território visual só dela.',
    solution:
      'Letras cheias e arredondadas em azul-sereno, com um script manuscrito na palavra “café” e um grão fazendo as vezes de símbolo. A paleta fria ao lado do amarelo-manteiga e do marrom preserva o calor da marca e a torna reconhecível de longe.',
    applicationNote:
      'A marca foi desenhada para funcionar grande na fachada e pequena no copo, que é por onde ela mais circula.',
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
  teaser: 'Saúde ocular explicada com calma.',
  blurb:
    'Posts, carrosséis e stories para fortalecer a presença digital da clínica. Cada peça parte de uma situação do dia a dia — dirigir à noite, ler o cardápio, passar horas na tela — e leva a informação de saúde ocular de forma clara e acolhedora.',
  shots: shots('clinica-viva', 6, 'Post do Viva Centro Optométrico'),
  modalBg: '#DBE585',
  modalFg: '#140A10',
  modalTagFg: '#4A5214',
};

export const DOUTOR_LENTES: Project = {
  id: 'doutor-lentes',
  name: 'Doutor Lentes',
  tag: 'Social media · Saúde e cuidado',
  teaser: 'Cuidados com lentes de contato, sem jargão.',
  blurb:
    'Campanhas promocionais, conteúdos educativos e materiais de engajamento. A linha editorial responde às dúvidas mais comuns de quem usa lentes — prazo de troca, higiene, mitos — numa linguagem direta e fácil de lembrar.',
  shots: shots('doutor-lentes', 6, 'Post do Doutor Lentes'),
  modalBg: '#DBE585',
  modalFg: '#140A10',
  modalTagFg: '#4A5214',
};

export const LIVIA: Project = {
  id: 'livia-meneses',
  name: 'Livia Meneses · Nutri',
  tag: 'Social media · Saúde e cuidado',
  teaser: 'Nutrição no tom de quem conversa.',
  blurb:
    'Presença digital acolhedora e profissional. Conteúdos informativos sobre nutrição, posts educativos e materiais visuais alinhados à identidade pessoal da profissional, com um tom leve que aproxima sem abrir mão do rigor técnico.',
  shots: shots('livia-meneses', 6, 'Post da Livia Meneses, nutricionista'),
  modalBg: '#F3C1DA',
  modalFg: '#140A10',
  modalTagFg: '#8A2457',
};

export const ACAMPS: Project = {
  id: 'acamps',
  name: "Acamp's",
  tag: 'Social media · Comunidade e eventos',
  teaser:
    'Campanha de inscrições para um acampamento jovem: convite, respostas às dúvidas e contagem regressiva.',
  blurb:
    'Campanha de inscrições para um acampamento jovem. Cada peça cuida de uma etapa: o convite, as dúvidas mais comuns — “e se eu não conhecer ninguém?” —, os depoimentos de quem já foi e a contagem regressiva. Cor saturada, colagem e tipografia grande para segurar a atenção no feed.',
  shots: shots('acamps', 7, "Post do Acamp's"),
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
      'Clínicas e profissionais de saúde. O trabalho aqui é equilibrar autoridade técnica e acolhimento: informação correta, dita de um jeito que convida a cuidar de si.',
    projects: [VIVA, DOUTOR_LENTES, LIVIA],
  },
  {
    id: 'comunidade',
    label: 'Área 02',
    title: 'Comunidade e eventos',
    description:
      'Público jovem, feed disputado. Aqui a peça precisa chamar atenção em um segundo e explicar no seguinte: cor saturada, colagem e tipografia grande.',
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
