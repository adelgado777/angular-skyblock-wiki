export type Rareza =
  | 'COMMON'
  | 'UNCOMMON'
  | 'RARE'
  | 'EPIC'
  | 'LEGENDARY'
  | 'MYTHIC'
  | 'DIVINE'
  | 'SPECIAL'
  | 'VERY_SPECIAL'
  | 'ADMIN'
  | 'UNOBTAINABLE';

export const RAREZAS: Rareza[] = [
  'COMMON',
  'UNCOMMON',
  'RARE',
  'EPIC',
  'LEGENDARY',
  'MYTHIC',
  'DIVINE',
  'SPECIAL',
];

export interface Objeto {
  id: string;
  nombre: string;
  rareza: Rareza;
  categoria: string;
  material: string;
  precioNpc: number | null;
  stats: { nombre: string; valor: number }[];
}

export interface Habilidad {
  id: string;
  nombre: string;
  descripcion: string;
  nivelMaximo: number;
  xpTotal: number;
  recompensas: string[];
}

export interface Apunte {
  id: string;
  titulo: string;
  tipo: string;
  texto: string;
  fecha: string;
}

export type EstadoCarga = 'cargando' | 'ok' | 'error';
