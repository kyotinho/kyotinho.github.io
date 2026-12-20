// Temas do site. O chocolate só existe para quem o liberou (caça aos ovos ou
// /easter-egg); sem a liberação, um 'chocolate' salvo vale como "seguir o sistema".
export type Tema = 'claro' | 'escuro' | 'chocolate';

export function temaEfetivo(salvo: string | null, liberado: boolean, sistemaEscuro: boolean): Tema {
  if (salvo === 'claro' || salvo === 'escuro') return salvo;
  if (salvo === 'chocolate' && liberado) return 'chocolate';
  return sistemaEscuro ? 'escuro' : 'claro';
}

export function proximoTema(atual: Tema, liberado: boolean): Tema {
  if (atual === 'claro') return 'escuro';
  if (atual === 'escuro' && liberado) return 'chocolate';
  return 'claro';
}

// Razão de contraste WCAG 2.x entre duas cores #rrggbb.
export function contraste(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}
