import { Injectable, effect, signal } from '@angular/core';
import { guardar, leer } from './almacen';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  readonly ids = signal<string[]>(leer('skywiki-favoritos', []));

  constructor() {
    // Cada vez que cambia la señal, se guarda en localStorage.
    effect(() => guardar('skywiki-favoritos', this.ids()));
  }

  alternar(id: string): void {
    this.ids.update((lista) =>
      lista.includes(id) ? lista.filter((f) => f !== id) : [...lista, id],
    );
  }
}
