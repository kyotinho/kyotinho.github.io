// Gera as imagens de compartilhamento (Open Graph, 1200x630) no build.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const arquivoFonte = (pacote: string, arquivo: string) =>
  readFile(join(process.cwd(), 'node_modules', '@fontsource', pacote, 'files', arquivo));

let fontes: Promise<Parameters<typeof satori>[1]['fonts']> | null = null;
function carregarFontes() {
  fontes ??= Promise.all([
    arquivoFonte('newsreader', 'newsreader-latin-500-normal.woff'),
    arquivoFonte('newsreader', 'newsreader-latin-400-italic.woff'),
    arquivoFonte('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'),
    arquivoFonte('jetbrains-mono', 'jetbrains-mono-latin-700-normal.woff'),
  ]).then(([serifa, serifaItalica, mono, monoNegrito]) => [
    { name: 'Newsreader', data: serifa, weight: 500 as const, style: 'normal' as const },
    { name: 'Newsreader', data: serifaItalica, weight: 400 as const, style: 'italic' as const },
    { name: 'JetBrains Mono', data: mono, weight: 400 as const, style: 'normal' as const },
    { name: 'JetBrains Mono', data: monoNegrito, weight: 700 as const, style: 'normal' as const },
  ]);
  return fontes;
}

type No = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const h = (style: Record<string, unknown>, ...children: unknown[]): No => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children },
});

const COR = { fundo: '#0f0e0c', texto: '#ebe5d8', suave: '#a69e8e', ambar: '#ffb000', linha: '#2e2a24' };

export interface DadosOg {
  comando: string;
  titulo: string;
  subtitulo?: string;
  rodapeDireita?: string;
}

export async function gerarSvg({ comando, titulo, subtitulo, rodapeDireita }: DadosOg): Promise<string> {
  const tamanhoTitulo = titulo.length > 70 ? 56 : titulo.length > 40 ? 66 : 80;
  const arvore = h(
    {
      // O satori soma padding e borda ao tamanho; descontamos aqui (1200x630 no total).
      width: 1200 - 72 * 2,
      height: 630 - 64 - 56 - 10,
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px 56px',
      background: COR.fundo,
      color: COR.texto,
      borderTop: `10px solid ${COR.ambar}`,
    },
    h(
      { fontFamily: 'JetBrains Mono', fontSize: 26, color: COR.suave },
      h({ color: COR.ambar }, 'sudo@kyotinho'),
      h({ whiteSpace: 'pre' }, ':~$ '),
      h({ color: COR.texto }, comando),
      h({ width: 15, height: 30, marginLeft: 6, background: COR.ambar }),
    ),
    h(
      { flexDirection: 'column', gap: 22 },
      h(
        { fontFamily: 'Newsreader', fontWeight: 500, fontSize: tamanhoTitulo, lineHeight: 1.04, letterSpacing: -1.5, maxWidth: 1000 },
        titulo,
      ),
      subtitulo
        ? h(
            { fontFamily: 'Newsreader', fontStyle: 'italic', fontSize: 32, lineHeight: 1.3, color: COR.suave, maxWidth: 960 },
            subtitulo.length > 140 ? subtitulo.slice(0, 137) + '…' : subtitulo,
          )
        : h({}, ''),
    ),
    h(
      {
        justifyContent: 'space-between',
        paddingTop: 22,
        borderTop: `2px solid ${COR.linha}`,
        fontFamily: 'JetBrains Mono',
        // Rodapé longo (lista de assuntos) usa fonte menor para caber ao lado do endereço.
        fontSize: (rodapeDireita ?? '').length > 45 ? 21 : 24,
        color: COR.suave,
      },
      h({ fontWeight: 700, color: COR.texto }, 'kyotinho.github.io'),
      h({ whiteSpace: 'pre' }, rodapeDireita ?? ''),
    ),
  );

  return satori(arvore as never, { width: 1200, height: 630, fonts: await carregarFontes() });
}

export async function gerarOg(dados: DadosOg): Promise<Uint8Array> {
  const svg = await gerarSvg(dados);
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
