export type BadgeData = {
  especie: string;
  nomeCientifico: string;
  nome: string;
  anilha: string;
  dataNasc: string;
  sexo: string;
  ctf: string;
  proprietario: string;
  fotoUrl: string | null;
  fundoUrl: string | null;
  fundoCor: string;
};

export type TemplateId =
  | 'classic'
  | 'modern'
  | 'vintage'
  | 'minimal'
  | 'nature'
  | 'dark'
  | 'passport';

export const SEXO_OPTIONS = ['MACHO', 'FÊMEA', 'INDEFINIDO'] as const;
export type Sexo = (typeof SEXO_OPTIONS)[number];
