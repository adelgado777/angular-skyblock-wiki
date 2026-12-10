import { Component, computed, input, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Objeto } from '../../services/modelos';

@Component({
  selector: 'app-tarjeta-item',
  imports: [DecimalPipe],
  templateUrl: './tarjeta-item.html',
})
export class TarjetaItem {
  readonly objeto = input.required<Objeto>();
  readonly esFavorito = input(false);
  // Aviso al padre: emite el id del objeto.
  readonly favorito = output<string>();

  protected readonly iniciales = computed(() =>
    this.objeto()
      .nombre.split(' ')
      .slice(0, 2)
      .map((p) => p.charAt(0))
      .join('')
      .toUpperCase(),
  );
}
