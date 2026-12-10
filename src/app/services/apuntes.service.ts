import { Injectable, effect, signal } from '@angular/core';
import { Apunte } from './modelos';
import { guardar, leer } from './almacen';

@Injectable({ providedIn: 'root' })
export class ApuntesService {
  readonly apuntes = signal<Apunte[]>(leer('skywiki-apuntes', []));
  readonly errorGuardado = signal(false);

  constructor() {
    effect(() => this.errorGuardado.set(!guardar('skywiki-apuntes', this.apuntes())));
  }

  anadir(datos: Omit<Apunte, 'id' | 'fecha'>): void {
    const nuevo: Apunte = { ...datos, id: crypto.randomUUID(), fecha: new Date().toISOString() };
    this.apuntes.update((lista) => [nuevo, ...lista]);
  }

  borrar(id: string): void {
    this.apuntes.update((lista) => lista.filter((a) => a.id !== id));
  }
}
