import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { EstadoCarga, Habilidad, Objeto, Rareza } from './modelos';

// Endpoints públicos de Hypixel: no necesitan API key.
const API = 'https://api.hypixel.net/v2/resources/skyblock';

interface ItemApi {
  id: string;
  name: string;
  tier?: Rareza;
  category?: string;
  material: string;
  npc_sell_price?: number;
  stats?: Record<string, number>;
}

interface SkillApi {
  name: string;
  description: string;
  maxLevel: number;
  levels: { level: number; totalExpRequired: number; unlocks: string[] }[];
}

// Quita los códigos de color de Minecraft (§a, %%green%%…) de los textos.
const limpiar = (texto: string) =>
  texto
    .replace(/§./g, '')
    .replace(/%%\w+%%/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// Para ordenar ignorando comillas y símbolos del principio.
// Los nombres que empiezan por letra van antes que los que empiezan por número.
const claveOrden = (nombre: string) => {
  const limpio = nombre.replace(/^[^\p{L}\p{N}]+/u, '').toLowerCase();
  return (/^\p{L}/u.test(limpio) ? '0' : '1') + limpio;
};

const bonito = (texto: string) =>
  texto
    .toLowerCase()
    .split('_')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');

@Injectable({ providedIn: 'root' })
export class SkyblockService {
  private readonly http = inject(HttpClient);

  readonly objetos = signal<Objeto[]>([]);
  readonly estadoObjetos = signal<EstadoCarga>('cargando');
  readonly errorObjetos = signal('');

  readonly habilidades = signal<Habilidad[]>([]);
  readonly estadoHabilidades = signal<EstadoCarga>('cargando');
  readonly errorHabilidades = signal('');

  cargarObjetos(forzar = false): void {
    if (this.estadoObjetos() === 'ok' && !forzar) return;
    this.estadoObjetos.set('cargando');
    this.http.get<{ success: boolean; items: ItemApi[] }>(`${API}/items`).subscribe({
      next: (r) => {
        const lista = r.items
          .filter((i) => limpiar(i.name).length > 0)
          .map<Objeto>((i) => ({
            id: i.id,
            nombre: limpiar(i.name),
            rareza: i.tier ?? 'COMMON',
            categoria: i.category ? bonito(i.category) : 'Otros',
            material: bonito(i.material),
            precioNpc: i.npc_sell_price ?? null,
            stats: Object.entries(i.stats ?? {}).map(([nombre, valor]) => ({
              nombre: bonito(nombre),
              valor,
            })),
          }));
        // Hay variantes con el mismo nombre y rareza: nos quedamos con una.
        const vistos = new Set<string>();
        const unicos = lista.filter((o) => {
          const clave = `${o.nombre}|${o.rareza}`;
          if (vistos.has(clave)) return false;
          vistos.add(clave);
          return true;
        });
        unicos.sort((a, b) => claveOrden(a.nombre).localeCompare(claveOrden(b.nombre)));
        this.objetos.set(unicos);
        this.estadoObjetos.set('ok');
      },
      error: (e) => {
        this.errorObjetos.set(e?.message ?? 'Error de red');
        this.estadoObjetos.set('error');
      },
    });
  }

  cargarHabilidades(forzar = false): void {
    if (this.estadoHabilidades() === 'ok' && !forzar) return;
    this.estadoHabilidades.set('cargando');
    this.http
      .get<{ success: boolean; skills: Record<string, SkillApi> }>(`${API}/skills`)
      .subscribe({
        next: (r) => {
          this.habilidades.set(
            Object.entries(r.skills).map(([id, s]) => {
              const ultimo = s.levels[s.levels.length - 1];
              return {
                id,
                nombre: s.name,
                descripcion: limpiar(s.description),
                nivelMaximo: s.maxLevel,
                xpTotal: ultimo?.totalExpRequired ?? 0,
                recompensas: (s.levels[0]?.unlocks ?? []).map(limpiar).slice(0, 3),
              };
            }),
          );
          this.estadoHabilidades.set('ok');
        },
        error: (e) => {
          this.errorHabilidades.set(e?.message ?? 'Error de red');
          this.estadoHabilidades.set('error');
        },
      });
  }
}
