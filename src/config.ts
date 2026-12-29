// Configurações do site num lugar só. Textos visíveis ficam em src/i18n/textos/.

export const SITE = {
  titulo: 'kyotinho',
  autor: 'William',
  url: 'https://kyotinho.github.io',
  readme: 'https://github.com/kyotinho/kyotinho',
};

// Widget de música no hero: lê do ListenBrainz (listenbrainz.org, ligado ao Spotify) o que está tocando.
// Sem usuário, o widget mostra só o link do Spotify.
export const MUSICA = {
  listenbrainzUsuario: 'kyoto',
  spotify: 'https://open.spotify.com/user/buzucaxd',
};

// Assuntos possíveis de uma nota (campo `assunto`), na ordem em que aparecem.
// O nome é a chave usada nas notas; os nomes traduzidos ficam nos textos de cada idioma.
export const ASSUNTOS = [
  { nome: 'Quant', slug: 'quant' },
  { nome: 'Finanças', slug: 'financas' },
  { nome: 'Economia', slug: 'economia' },
  { nome: 'Matemática', slug: 'matematica' },
  { nome: 'Computação', slug: 'computacao' },
  { nome: 'Hobbies', slug: 'hobbies' },
] as const;

// Tipos de nota (campo `tipo`): o que a pessoa quer ao abrir a página.
// São as quatro necessidades do Diátaxis (https://diataxis.fr). Serve para quem escreve: não aparece no site.
export const TIPOS = ['entender', 'aprender', 'fazer', 'consultar'] as const;

export type NomeAssunto = (typeof ASSUNTOS)[number]['nome'];

// Comentários com Giscus (https://giscus.app).
// Os comentários só aparecem quando `categoriaId` estiver preenchido.
// Para isso: ligar Discussions no repositório e instalar o app do Giscus.
export const GISCUS = {
  repo: 'kyotinho/kyotinho.github.io',
  repoId: 'R_kgDOWY2Xwg',
  categoria: 'Announcements',
  categoriaId: '',
};
