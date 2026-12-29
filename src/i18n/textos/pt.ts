// Textos em português. As outras línguas seguem exatamente esta estrutura.

export type Trecho = { t: string; a?: string };
export type Item = { titulo?: string; texto: string; link?: string };
export type Grupo = { titulo?: string; itens: Item[] };
export type Secao = { slug: string; titulo: string; resumo: string; grupos: Grupo[] };

export const pt = {
  meta: {
    titulo: 'Blog do Kyoto',
    descricao: 'Estudos e anotações do William sobre quant, finanças, economia, matemática e computação, e um pouco dos seus hobbies.',
  },
  nav: {
    principal: 'Principal',
    timeline: 'timeline',
    certificados: 'certificados',
    mercado: 'mercado',
    sobre: 'sobre',
    acompanhar: 'acompanhar',
    pular: 'Pular para o conteúdo',
    idioma: 'Idioma',
    tema: 'Tema',
    temas: { claro: 'claro', escuro: 'escuro', auto: 'auto', chocolate: 'chocolate' },
    redes: 'Redes',
    inicio: 'Início do blog',
  },
  natal: {
    felizNatal: 'feliz natal',
    enfeites: 'enfeites de natal',
  },
  anonovo: {
    feliz: 'feliz {ano}',
    enfeites: 'enfeites de ano novo',
  },
  pascoa: {
    feliz: 'feliz páscoa',
    enfeites: 'enfeites de páscoa',
    ovo: 'ovo de páscoa escondido',
    contador: 'ovos: {n}/{total}',
    ok: 'tema chocolate liberado',
    dica: 'dica: o botão de tema agora tem uma terceira opção',
    fechar: 'fechar',
  },
  segredo: {
    titulo: "olá, hacker",
    descricao: "Uma página que não deveria ser encontrada.",
    mensagem: "olá, hacker! Você provavelmente acessou essa página pois descobriu ela indexada no domínio não é mesmo? Nesse caso, aqui está sua recompensa que tanto deseja, clique nesse botão e desbloqueie ela",
    botao: "desbloquear",
    jaTem: "você já tem o tema chocolate",
    ehPascoa: "agora é Páscoa — ache os 5 ovos escondidos pelo site",
    inicio: "voltar para a inicial",
  },
  abril: {
    "enfeites": "pegadinha de 1º de abril",
    "echo": "echo \"1º de abril!\"",
    "titulo": "Blog do Kioto",
    "marca": "kyotinhu",
    "menu": {
      "timeline": "timilaine",
      "certificados": "sertificados",
      "mercado": "mercadu",
      "acompanhar": "acompanha"
    },
    "usuario": "sduo@kyotinho",
    "frases": [
      "testanu i estudanu estrategias",
      "procurandu edji",
      "compranu no topu",
      "rodanu backteste em Pitom e C++",
      "otimizanu o overfiting",
      "lenu peiper e num entendenu nada",
      "vendenu no fundu"
    ],
    "rodape": {
      "acompanhar": "acompanha",
      "rss": "rsss",
      "readme": "reidmi"
    },
    "legenda": "cat ~/asa-mitka.pgn",
    "subtitulo": [
      {
        "t": "Por Wiliam, estudanti de "
      },
      {
        "t": "Ecomonia",
        "a": "economia"
      },
      {
        "t": " e "
      },
      {
        "t": "Siência da Computassão",
        "a": "computacao"
      },
      {
        "t": " (trancou 3 vezes). Estudos e anotassões de "
      },
      {
        "t": "quant",
        "a": "quant"
      },
      {
        "t": " (perdi dinheiro), "
      },
      {
        "t": "finansas",
        "a": "financas"
      },
      {
        "t": " (perdi mais) e "
      },
      {
        "t": "matemátca",
        "a": "matematica"
      },
      {
        "t": " (errei a conta), e um pouco dos meus "
      },
      {
        "t": "robis",
        "a": "hobbies"
      },
      {
        "t": " (dormir)."
      }
    ],
    "destaque": "Nota",
    "opsec": "coisas que escrevi",
    "opsecComentario": "# não publico nada pra ninguém copiar minhas estratégia",
    "sobreTitulo": "sobre_final_v2_AGORAVAI.txt",
    "sobreBlocos": [
      {
        "rotulo": "o que eu finjo que faço",
        "texto": "Abro o gráfico, desenho uma linha e chamo de estratégia quantitativa. Cuido de uma comunidade quant onde todo mundo já quebrou a conta pelo menos uma vez."
      },
      {
        "rotulo": "interessis",
        "texto": "Comprar no topo, vender no fundo e backtest de 300% ao ano que nunca funcionou ao vivo."
      },
      {
        "rotulo": "projetos (abandonados)",
        "texto": "Uma biblioteca com 3 livros, um notebook que só roda na minha máquina e um livro parado no capítulo 1 desde 2023."
      }
    ],
    "lerMenos": "Ler menos"
  },
  halloween: {
    enfeites: "enfeites de halloween",
    feliz: "feliz halloween",
  },
  eu: {
    fotoAlt: 'Asa Mitaka, de Chainsaw Man, em traço de mangá',
    ouvindo: 'o que ando ouvindo',
    tocando: 'tocando agora',
    ultima: 'ouvido por último',
    perfilSpotify: 'meu perfil no Spotify',
  },
  hero: {
    titulo: 'Blog do Kyoto',
    subtitulo: [
      { t: 'Por William, estudante de ' },
      { t: 'Economia', a: 'economia' },
      { t: ' e ' },
      { t: 'Ciência da Computação', a: 'computacao' },
      { t: '. Estudos e anotações de ' },
      { t: 'quant', a: 'quant' },
      { t: ", " },
      { t: 'finanças', a: 'financas' },
      { t: " e " },
      { t: "matemática", a: 'matematica' },
      { t: ', e um pouco dos meus ' },
      { t: 'hobbies', a: 'hobbies' },
      { t: '.' },
    ] as Trecho[],
    frases: [
      'testando e estudando estratégias',
      'procurando edge',
      'otimizando e criando modelos financeiros',
      'rodando backtests em Python e C++',
      'medindo risco e montando portfólios',
      'lendo papers e anotando tudo aqui',
      'aprendendo mais sobre computação',
      'aprendendo mais sobre finanças',
      'aprendendo mais sobre economia',
      'mexendo no homelab',
      'me divertindo',
    ],
  },
  faixa: {
    rotulo: 'Cotações e indicadores',
    subiu: 'subiu',
    caiu: 'caiu',
    ultimas: 'Últimas notas',
    aa: 'a.a.',
    pp: 'p.p.',
  },
  mercado: {
    titulo: "Mercado",
    descricao: "Cotações e indicadores que eu acompanho, com gráfico de 12 meses.",
    intro: "O que eu acompanho, com 12 meses de histórico. Atualiza nos dias úteis à noite; cripto e ouro atualizam sozinhos com a página aberta.",
    dia: "no dia",
    mes: "no mês",
    ano: "no ano",
    ultimos30: "últimos 30 dias",
    ultimos12: "últimos 12 meses",
    minimo: "mín.",
    maximo: "máx.",
    fonte: "fonte",
    aoVivo: "ao vivo",
    vazio: "As cotações não carregaram na última atualização. Volte mais tarde.",
    aviso: "Dados informativos, com atraso. Não é recomendação de investimento.",
    detalhes: "ver em mercado",
    bolsas: {
      titulo: "bolsas",
      nomes: { ibov: "Principal índice da bolsa brasileira", ifix: "Fundos imobiliários da B3", sp500: "500 grandes empresas dos EUA (contrato)", nasdaq: "100 grandes empresas da Nasdaq (contrato)" },
      nota: "Gráficos do TradingView; os da B3 têm atraso. No S&P 500 e no Nasdaq 100, o que aparece é um contrato que acompanha o índice, e o valor pode diferir um pouco do oficial.",
    },
    grupos: { cripto: "cripto e ouro", mundo: "mundo", brasil: "brasil" },
    curtos: { ouro: "OURO", minerio: "MINÉRIO" },
    nomes: {
      btc: "Bitcoin",
      eth: "Ethereum",
      ouro: "Ouro, por onça (token PAXG)",
      brent: "Petróleo Brent, por barril",
      minerio: "Minério de ferro, por tonelada (média mensal)",
      treasury: "Juros dos EUA, título de 10 anos",
      vix: "VIX, o “índice do medo”",
      selic: "Meta da taxa Selic",
      cdi: "CDI",
      ipca: "Inflação (IPCA) em 12 meses",
      dolar: "Dólar",
      euro: "Euro",
    },
  },
  bento: {
    destaque: 'notas/destaque',
    vazio: '# ainda não há notas publicadas. a primeira aparece aqui.',
    recentes: 'notas/recentes',
    proximas: 'As próximas notas aparecem aqui.',
    timeline: 'ver a timeline',
    assuntos: 'assuntos/',
    projetosTitulo: "projetos/",
    projetosVerTodos: "ver todos no GitHub",
    projetosVazio: "Os repositórios aparecem aqui.",
    estrelas: "estrelas",
    sobreTitulo: 'sobre.txt',
    sobreBlocos: [
      { rotulo: "o que eu faço", texto: "Estudo Economia e Ciência da Computação, testo estratégias quantitativas e cuido de uma comunidade quant e de uma biblioteca de estudos no Discord." },
      { rotulo: "interesses", texto: "Pesquisa quant, portfólio e risco, econometria, machine learning em finanças e computação de alto desempenho." },
      { rotulo: "projetos", texto: "Uma biblioteca pública de conhecimento, notebooks de pesquisa, um livro e uma comunidade quant maior no Brasil." },
    ],
    lerMais: 'Ler mais',
    min: 'min',
  },
  assuntos: {
    Quant: { nome: 'Quant', pasta: 'quant/', resumo: 'pesquisa sistemática, backtests, risco' },
    Finanças: { nome: 'Finanças', pasta: 'financas/', resumo: "contabilidade, finanças pessoais e corporativas, gestão de risco, mercado e investimentos" },
    Economia: { nome: 'Economia', pasta: 'economia/', resumo: 'econometria, séries temporais, otimização' },
    Matemática: { nome: "Matemática", pasta: "matematica/", resumo: "cálculo, álgebra linear, probabilidade, otimização" },
    Computação: { nome: 'Computação', pasta: 'computacao/', resumo: 'Python, C++, dados, Linux, homelab' },
    Hobbies: { nome: 'Hobbies', pasta: 'hobbies & outros/', resumo: 'xadrez, poker, música, livros, LEGO' },
  },
  callouts: { nota: 'nota', dica: 'dica', aviso: 'aviso', perigo: 'perigo' },
  nota: {
    leitura: (n: number) => `${n} min de leitura`,
    atualizada: 'atualizada em',
    sumario: 'sumário',
    anterior: '← anterior',
    proxima: 'próxima →',
    comentarios: 'comentarios',
    tags: 'Tags',
    escritaEm: 'Esta nota foi escrita em português.',
    carregandoGrafico: 'carregando gráfico…',
    publicada: 'Publicada em',
    assunto: 'Assunto',
    leituraRotulo: 'Leitura',
    tipoRotulo: 'Tipo de página',
    tipos: { entender: 'para entender', aprender: 'para aprender fazendo', fazer: 'para resolver', consultar: 'para consultar' },
    antes: 'antes de ler',
    depois: 'para continuar',
    citadaEm: 'citada em',
  },
  listas: {
    vazio: '# nenhuma nota aqui ainda.',
    comTag: (t: string) => `Notas com a tag ${t}.`,
    doAssunto: (a: string) => `Notas sobre ${a}`,
  },
  timeline: {
    titulo: 'Timeline',
    descricao: 'Todas as notas em ordem, da mais nova para a mais antiga.',
    vazio: 'Nenhuma nota ainda. A primeira entra no topo desta linha.',
    notas: (n: number) => (n === 1 ? '1 nota' : `${n} notas`),
  },
  certificados: {
    titulo: 'Certificados',
    descricao: 'Certificados que já tenho e os que estão no meu radar.',
    obtidos: 'Obtidos',
    radar: 'No radar',
    rotulo: { obtido: 'obtido', radar: 'no radar' },
    aviso: 'Os do radar são caminhos possíveis, não certificações concluídas. Os planos podem mudar.',
    grupos: { idiomas: 'Idiomas', financas: 'Finanças', ti: 'TI, redes e segurança' },
    descricoes: {
      toefl: 'Teste de inglês acadêmico. Nota 112 de 120.',
      ccaaEn: 'Certificado do curso de inglês.',
      ccaaEs: 'Certificado do curso de espanhol (nível C2).',
      cpa: "Porta de entrada para distribuir investimentos no Brasil. Substituiu a CPA-10 em 2026.",
      cproR: "Relacionamento com o investidor: perfil, riscos e recomendação. Sucessora da CPA-20.",
      cproI: "O nível mais técnico: estrutura dos produtos e montagem de carteiras. Exige a CPA.",
      cfa: 'Análise de investimentos, valuation e gestão de portfólio.',
      frm: 'Gestão de risco financeiro.',
      cfp: 'Planejamento financeiro pessoal.',
      cqf: 'Finanças quantitativas: modelos, derivativos e machine learning.',
      cisco: 'Redes, do CCNA até o CCIE.',
      comptiaA: 'Hardware e suporte de TI.',
      comptiaNet: 'Fundamentos de redes.',
      comptiaSec: 'Fundamentos de segurança.',
      isc2: 'Certificações de cibersegurança.',
      chfi: 'Investigação forense digital.',
      cloud: 'Trilhas de nuvem da AWS e da Microsoft.',
    },
  },
  sobre: {
    titulo: "Sobre",
    descricao: "O que eu faço, o que me interessa e os projetos que quero tocar.",
    intro: "Este blog reúne meus estudos e anotações. Aqui fica o que eu faço, o que me interessa e os projetos que quero tocar.",
    secoesTitulo: "Mais sobre mim",
    blocos: [
      {
        titulo: "O que eu faço",
        itens: [
          { texto: "Estudo Economia e Ciência da Computação, em dupla graduação." },
          { texto: "Testo e estudo estratégias quantitativas: dados de mercado, backtests em Python e modelos em C++." },
          { texto: "Lidero um projeto de replicação de um hedge fund quantitativo (\"Omnicron\")." },
          { texto: "Lidero a comunidade Selfmade Brazilian Developers and Development Students." },
          { texto: "Mantenho uma biblioteca de estudos gratuita no Discord, com material em português." },
          { texto: "Cuido de um homelab: servidores, virtualização e serviços self-hosted." },
          { texto: "Anoto aqui tudo o que estou estudando." },
        ],
      },
      {
        titulo: "Interesses",
        itens: [
          { texto: "Pesquisa quantitativa e alpha research." },
          { texto: "Gestão de portfólio e de risco." },
          { texto: "Econometria, séries temporais e economia matemática." },
          { texto: "Machine learning aplicado a finanças." },
          { texto: "Computação de alto desempenho e sistemas de baixa latência." },
          { texto: "Engenharia de dados financeiros." },
          { texto: "Microestrutura de mercado e execução." },
          { texto: "Linux, redes, virtualização e segurança." },
          { texto: "Psicologia, filosofia e neurociência." },
        ],
      },
      {
        titulo: "Projetos que quero tocar",
        itens: [
          { titulo: "Biblioteca pública de conhecimento", texto: "Um acervo aberto a quem quiser aprender, com o arquivo organizado dos meus estudos e anotações." },
          { titulo: "Comunidade quant no Brasil", texto: "Ajudar a construir uma comunidade maior de finanças quantitativas no país." },
          { titulo: "Notebooks e pesquisas", texto: "Publicar notebooks Jupyter, experimentos e pesquisas." },
          { titulo: "Livro e ensaios", texto: "Um livro sobre os assuntos que amo e minha filosofia de vida, além de ensaios." },
          { titulo: "Dotfiles", texto: "Compartilhar minhas configurações de Linux." },
          { titulo: "Empreender e investir", texto: "Criar negócios do zero e investir pensando em valor de longo prazo." },
        ],
      },
      {
        titulo: "Onde quero chegar",
        itens: [
          { texto: "Trabalhar como Quantitative Developer e Portfolio Manager." },
          { texto: "No longo prazo: pós-graduação em Economia, Computação ou Matemática, um MBA e talvez um doutorado." },
        ],
      },
    ] as Grupo[],
  },
  perfil: [
    {
      slug: 'estudando',
      titulo: 'Estudando agora',
      resumo: 'O que estou explorando neste momento.',
      grupos: [
        {
          itens: [
            { texto: 'Machine learning aplicado a finanças quantitativas com Qlib, scikit-learn e modelos preditivos.' },
            { texto: 'Pipelines de dados financeiros e motores de backtest em Python para pesquisa e validação de estratégias.' },
            { texto: 'Otimização de desempenho em C++ para modelos pesados e sistemas de baixa latência.' },
            { texto: 'Dashboards e visualizações financeiras interativas com JavaScript e React.' },
            { texto: 'Econometria financeira, séries temporais e modelagem estatística.' },
            { texto: 'Cálculo estocástico, arbitragem estatística e modelagem de risco.' },
            { texto: 'Stata para análise de dados, visualização e relatórios automatizados.' },
          ],
        },
      ],
    },
    {
      slug: 'areas',
      titulo: 'Áreas de interesse',
      resumo: 'Os temas que eu quero seguir na carreira.',
      grupos: [
        {
          itens: [
            { titulo: 'Pesquisa quantitativa', texto: 'Estratégias sistemáticas com modelagem estatística, fatores, alpha research e backtests (Qlib).' },
            { titulo: 'Finanças matemáticas e otimização', texto: 'Probabilidade, estatística, álgebra linear e métodos numéricos aplicados a precificação e derivativos.' },
            { titulo: 'Gestão de portfólio e risco', texto: 'Construção de carteira, alocação, diversificação, retorno ajustado ao risco, Monte Carlo e testes de estresse.' },
            { titulo: 'Economia financeira e econometria', texto: 'Mercados, macroeconomia, séries temporais, modelos de fatores e precificação empírica de ativos.' },
            { titulo: 'Computação de alto desempenho', texto: 'C++ para otimização, algoritmos eficientes em memória, paralelismo e sistemas de baixa latência.' },
            { titulo: 'Engenharia de dados financeiros', texto: 'Pipelines de dados de mercado com SQL, Apache Spark, computação distribuída e tempo real.' },
            { titulo: 'Machine learning em finanças', texto: 'Aprendizado estatístico, deep learning, previsão e detecção de regimes de mercado.' },
            { titulo: 'Backtest e validação', texto: 'Pesquisa reprodutível que considera custos, slippage, liquidez, validação fora da amostra e vieses.' },
            { titulo: 'Ferramentas de pesquisa', texto: 'Python para pesquisa, C++ para desempenho, SQL para dados e JavaScript para dashboards.' },
            { titulo: 'Microestrutura e execução', texto: 'Livro de ofertas, liquidez, impacto de mercado e qualidade de execução.' },
          ],
        },
      ],
    },
    {
      slug: 'habilidades',
      titulo: 'Habilidades',
      resumo: 'Dados, finanças, sistemas, matemática e mídia.',
      grupos: [
        {
          titulo: 'Dados e análise',
          itens: [
            { texto: 'Dashboards de KPI para relatórios executivos e acompanhamento de desempenho.' },
            { texto: 'Contar histórias com dados para públicos técnicos e não técnicos.' },
            { texto: 'Tableau, Power BI e Excel avançado.' },
            { texto: 'SQL para extrair, transformar e agregar dados.' },
            { texto: 'Apache Spark para processar grandes bases financeiras.' },
            { texto: 'Fluxos com Qlib para pesquisa de estratégias.' },
          ],
        },
        {
          titulo: 'Negócios e finanças',
          itens: [
            { texto: 'FP&A: planejamento, orçamento, previsão e análise de variações.' },
            { texto: 'Contabilidade: demonstrações financeiras e relatórios.' },
            { texto: "Finanças pessoais: orçamento, reserva, dívidas e investimentos." },
            { texto: "Gestão de risco: risco de mercado, de crédito, de liquidez e operacional." },
            { texto: "Mercado financeiro e investimentos: ações, renda fixa, derivativos e fundos." },
            { texto: "Finanças corporativas: orçamento de capital, custo de capital, estrutura de capital e valuation." },
            { texto: 'Empreendedorismo, marketing e vendas.' },
            { texto: 'Liderança e gestão de projetos.' },
          ],
        },
        {
          titulo: 'TI e sistemas',
          itens: [
            { texto: 'Montagem de workstations e servidores, com interesse em plataformas HEDT.' },
            { texto: 'Homelab: Jellyfin/Plex, Nextcloud, Syncthing, Home Assistant, Pi-hole, VPNs e proxies reversos.' },
            { texto: 'Proxmox VE, Docker e ZFS.' },
            { texto: 'Distribuições Linux, gerenciadores de janela e ricing.' },
            { texto: 'Redes com VLANs, pfSense e WireGuard.' },
            { texto: 'Ajuste de desempenho: kernel, cache em SSD e memória.' },
          ],
        },
        {
          titulo: 'Economia matemática',
          itens: [
            { texto: 'Cálculo, análise, álgebra linear e otimização (Lagrange, KKT, estática comparativa).' },
            { texto: 'EDOs e equações em diferenças aplicadas a modelos econômicos.' },
            { texto: 'Probabilidade, LGN, TCL e máxima verossimilhança.' },
            { texto: 'Análise real, topologia e teoremas de ponto fixo em equilíbrio geral.' },
            { texto: 'Econometria: regressão matricial, Gauss–Markov e inferência.' },
          ],
        },
        {
          titulo: 'Conteúdo e mídia',
          itens: [
            { texto: 'Mais de 10 milhões de views no YouTube, TikTok e Instagram; 50 vídeos acima de 100 mil views.', link: 'https://postimg.cc/gallery/zJPPM40' },
            { texto: 'After Effects, Photoshop, Premiere, Illustrator, DaVinci Resolve e Blender.' },
            { texto: 'Roteiro, copywriting e narrativa.' },
          ],
        },
        {
          titulo: 'Cibersegurança',
          itens: [{ texto: 'Fundamentos e engenharia reversa, praticando no TryHackMe.' }],
        },
      ],
    },
    {
      slug: 'stack',
      titulo: 'Stack',
      resumo: 'Ferramentas que uso e as que estou aprendendo.',
      grupos: [
        { titulo: 'Uso', itens: [{ texto: 'JavaScript, Node.js, Deno, HTML, Python, SQLite, PostgreSQL, Linux, Neovim, Docker, LaTeX, Git, Blender, Obsidian, Figma, Notion, Photoshop, Premiere, After Effects, VS Code, PyCharm, IntelliJ, PowerShell' }] },
        { titulo: 'Aprendendo', itens: [{ texto: 'C, C++, C#, Rust, R, OCaml, Perl, PHP, Lua, Vue, TensorFlow, MySQL, Raspberry Pi, AWS, Azure, GCP' }] },
        { titulo: 'Distros', itens: [{ texto: 'Arch, Debian, Mint, Kali, NixOS, Red Hat, Ubuntu' }] },
      ],
    },
    {
      slug: 'conquistas',
      titulo: 'Conquistas',
      resumo: 'Tudo o que fiz até aqui.',
      grupos: [
        {
          itens: [
            { titulo: '2026', texto: 'Líder de projeto e pesquisador numa replicação de hedge fund quantitativo ("Omnicron").' },
            { titulo: '2025–hoje', texto: 'Líder da comunidade Selfmade Brazilian Developers and Development Students.' },
            { titulo: '2025', texto: 'Top 10 no campeonato de trading de Investment Banking do BTG Pactual, aos 20 anos.' },
            { titulo: '2024–2025', texto: 'Membro da Empresa Júnior de Economia da UnB.' },
            { titulo: '2024', texto: 'Presidente do Centro Acadêmico de Economia da UnB.' },
            { titulo: '2024', texto: 'Membro de uma startup de consultoria financeira que usava modelos GPT, Excel e Power BI para FP&A.' },
            { titulo: '2021', texto: 'Fundei uma biblioteca de estudos gratuita no Discord, com material em português do ensino fundamental à universidade.' },
            { titulo: '2019, 2021–2023', texto: 'Representante de turma e participante das decisões da escola no fundamental e no médio.' },
            { texto: 'E outros projetos acadêmicos, de pesquisa e de comunidade.' },
          ],
        },
      ],
    },
    {
      slug: 'idiomas',
      titulo: 'Idiomas',
      resumo: 'Sete línguas, em níveis diferentes.',
      grupos: [
        {
          itens: [
            { titulo: '🇧🇷 Português', texto: 'Nativo.' },
            { titulo: '🇺🇸 Inglês', texto: 'TOEFL iBT 112; certificado CCAA (C2 autoavaliado).' },
            { titulo: '🇪🇸 Espanhol', texto: 'C2, certificado CCAA.' },
            { titulo: '🇩🇪 Alemão', texto: 'B2 (autoavaliado; Busuu e Duolingo).' },
            { titulo: '🇫🇷 Francês', texto: 'B1 (autoavaliado; Busuu e Duolingo).' },
            { titulo: '🇨🇳 Chinês', texto: 'B1 (autoavaliado; Busuu e Duolingo).' },
            { titulo: '🇮🇹 Italiano', texto: 'B1 (autoavaliado; Busuu e Duolingo).' },
          ],
        },
      ],
    },
    {
      slug: 'hobbies',
      titulo: 'Hobbies',
      resumo: 'O que eu faço fora dos estudos.',
      grupos: [
        {
          itens: [
            { titulo: 'Xadrez, poker e games', texto: 'Treinam reconhecer padrões, pensar à frente, lidar com incerteza e decidir sob pressão.' },
            { titulo: 'Música', texto: 'Toco guitarra e bateria (sem ser expert).' },
            { titulo: 'Leitura', texto: 'Psicologia, filosofia, física, química, história e neurociência.', link: 'https://www.goodreads.com/user/show/168663463' },
            { titulo: 'Digitação', texto: '81+ palavras por minuto com 100% de precisão.' },
            { titulo: 'Trabalhos manuais e coleções', texto: 'LEGO, origami e sua geometria, botânica, artesanato, relógios, porcelana e decoração.' },
            { titulo: 'Viagens e cultura', texto: 'Viagens, comida, natureza, arte e engenharia automotiva.' },
            { titulo: 'Mente e comportamento', texto: 'Socionics, teoria da personalidade, psicologia e neurociência; treino cognitivo no MindBuilding.' },
          ],
        },
      ],
    },
    {
      slug: 'objetivos',
      titulo: 'Objetivos',
      resumo: 'Sonhos e planos de longo prazo.',
      grupos: [
        {
          itens: [
            { titulo: 'Biblioteca pública de conhecimento', texto: 'Manter uma biblioteca aberta a quem quiser aprender, com o arquivo dos meus estudos e anotações.' },
            { titulo: 'Escrever e publicar', texto: 'Um livro sobre os assuntos que amo e minha filosofia de vida, além de artigos e ensaios.' },
            { titulo: 'Viver das minhas paixões', texto: 'Juntar criação de conteúdo, ensino, economia, computação e hobbies numa rotina que valha a pena.' },
            { titulo: 'Empreender e investir', texto: 'Construir negócios do zero e investir pensando em valor de longo prazo.' },
            { titulo: 'Crescer como quant', texto: 'Seguir melhorando em desenvolvimento quantitativo, análise financeira e finanças computacionais.' },
          ],
        },
      ],
    },
    {
      slug: 'carreira',
      titulo: 'Carreira',
      resumo: 'Os cargos que me interessam.',
      grupos: [
        {
          itens: [
            { titulo: 'Finanças quantitativas e trading', texto: 'Quant Developer, Quant Researcher, Quant Trader.' },
            { titulo: 'Investment banking, M&A e private equity', texto: 'Analista de investimentos, M&A e PE: modelagem, valuation e finanças corporativas.' },
            { titulo: 'IA e machine learning', texto: 'AI Engineer, ML Engineer, Research Engineer.' },
            { titulo: 'Software, dados e nuvem', texto: 'Backend, Data, Platform, Cloud Engineer e SRE.' },
            { titulo: 'Cibersegurança e infraestrutura', texto: 'Security, Cloud Security e Infrastructure Engineer.' },
            { titulo: 'Gestão de ativos e research', texto: 'Equity Research, Portfolio Analyst e Portfolio Manager.' },
          ],
        },
      ],
    },
  ] as Secao[],
  acompanhar: {
    titulo: 'Acompanhar',
    descricao: 'Como receber as notas novas.',
    intro: 'Para receber as notas novas, adicione o endereço abaixo num leitor de RSS (Feedly, Inoreader, NetNewsWire, Thunderbird ou outro). Alguns navegadores, como o Vivaldi, já vêm com um leitor de RSS embutido.',
    copiar: 'copiar',
    copiado: 'copiado',
    redes: 'Ou me acompanhe por aqui:',
    ultimas: 'Últimas notas',
  },
  rodape: { direitos: 'William' },
};

export type Textos = typeof pt;
