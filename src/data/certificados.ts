// Certificados. Descrições traduzidas ficam em textos.certificados.descricoes[id].
// Para adicionar um: copie uma linha, escolha um id novo e escreva a descrição em cada idioma.

export type StatusCertificado = 'obtido' | 'radar';
export type GrupoCertificado = 'idiomas' | 'financas' | 'ti';

export interface Certificado {
  id: string;
  sigla: string;
  nome: string;
  emissor: string;
  grupo: GrupoCertificado;
  status: StatusCertificado;
  detalhe?: string;
}

export const CERTIFICADOS: Certificado[] = [
  { id: 'toefl', sigla: 'TOEFL', nome: 'TOEFL iBT', emissor: 'ETS', grupo: 'idiomas', status: 'obtido', detalhe: '112 / 120' },
  { id: 'ccaaEn', sigla: 'EN', nome: 'English', emissor: 'CCAA', grupo: 'idiomas', status: 'obtido' },
  { id: 'ccaaEs', sigla: 'ES', nome: 'Español', emissor: 'CCAA', grupo: 'idiomas', status: 'obtido', detalhe: 'C2' },
  { id: 'cpa', sigla: 'CPA', nome: 'Certificado Profissional ANBIMA', emissor: 'ANBIMA', grupo: 'financas', status: 'radar' },
  { id: 'cproR', sigla: 'C-PRO R', nome: 'Certificado Profissional ANBIMA de Relacionamento', emissor: 'ANBIMA', grupo: 'financas', status: 'radar' },
  { id: 'cproI', sigla: 'C-PRO I', nome: 'Certificado Profissional ANBIMA de Investimento', emissor: 'ANBIMA', grupo: 'financas', status: 'radar' },
  { id: 'cfa', sigla: 'CFA', nome: 'Chartered Financial Analyst', emissor: 'CFA Institute', grupo: 'financas', status: 'radar' },
  { id: 'frm', sigla: 'FRM', nome: 'Financial Risk Manager', emissor: 'GARP', grupo: 'financas', status: 'radar' },
  { id: 'cfp', sigla: 'CFP', nome: 'Certified Financial Planner', emissor: 'FPSB', grupo: 'financas', status: 'radar' },
  { id: 'cqf', sigla: 'CQF', nome: 'Certificate in Quantitative Finance', emissor: 'CQF Institute', grupo: 'financas', status: 'radar' },
  { id: 'cisco', sigla: 'CCNA', nome: 'CCNA → CCIE', emissor: 'Cisco', grupo: 'ti', status: 'radar' },
  { id: 'comptiaA', sigla: 'A+', nome: 'CompTIA A+', emissor: 'CompTIA', grupo: 'ti', status: 'radar' },
  { id: 'comptiaNet', sigla: 'N+', nome: 'CompTIA Network+', emissor: 'CompTIA', grupo: 'ti', status: 'radar' },
  { id: 'comptiaSec', sigla: 'S+', nome: 'CompTIA Security+', emissor: 'CompTIA', grupo: 'ti', status: 'radar' },
  { id: 'isc2', sigla: 'ISC2', nome: 'ISC2', emissor: 'ISC2', grupo: 'ti', status: 'radar' },
  { id: 'chfi', sigla: 'CHFI', nome: 'Computer Hacking Forensic Investigator', emissor: 'EC-Council', grupo: 'ti', status: 'radar' },
  { id: 'cloud', sigla: 'CLOUD', nome: 'AWS · Azure', emissor: 'AWS, Microsoft', grupo: 'ti', status: 'radar' },
];
