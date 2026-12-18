// Configurações do site num lugar só.

export const SITE = {
  titulo: 'kyotinho',
  descricao:
    'Notas do William sobre mercados, código e o resto: quant, finanças, economia, computação e vida.',
  autor: 'William',
  url: 'https://kyotinho.github.io',
  idioma: 'pt-BR',
};

// Assuntos possíveis de uma nota, na ordem em que aparecem no site.
export const ASSUNTOS = [
  { nome: 'Quant', slug: 'quant', resumo: 'pesquisa sistemática, backtests, risco' },
  { nome: 'Finanças', slug: 'financas', resumo: 'FP&A, valuation, portfólio' },
  { nome: 'Economia', slug: 'economia', resumo: 'econometria, séries temporais, otimização' },
  { nome: 'Computação', slug: 'computacao', resumo: 'Python, C++, dados, Linux, homelab' },
  { nome: 'Vida', slug: 'vida', resumo: 'xadrez, poker, música, livros, LEGO' },
] as const;

export type NomeAssunto = (typeof ASSUNTOS)[number]['nome'];

export const LINKS = [
  { nome: 'GitHub', url: 'https://github.com/kyotinho' },
  { nome: 'Lichess', url: 'https://lichess.org/@/kyoto_gambit' },
  { nome: 'Goodreads', url: 'https://www.goodreads.com/user/show/168663463' },
  { nome: 'Discord', url: 'https://discord.com/users/483406489533415444' },
];

// Comentários com Giscus (https://giscus.app).
// Os comentários só aparecem quando `categoriaId` estiver preenchido.
// Para isso: ligar Discussions no repositório e instalar o app do Giscus.
export const GISCUS = {
  repo: 'kyotinho/kyotinho.github.io',
  repoId: 'R_kgDOWY2Xwg',
  categoria: 'Announcements',
  categoriaId: '',
  mapeamento: 'pathname',
  idioma: 'pt',
};

// Frases do efeito de digitação na página inicial.
export const FRASES_DIGITACAO = [
  'anotando quant, finanças e economia',
  'escrevendo backtests em Python e C++',
  'lendo sobre econometria e séries temporais',
  'mexendo no homelab',
  'e falando de xadrez, livros e LEGO',
];
