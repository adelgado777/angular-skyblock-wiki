import { Component, input, output } from '@angular/core';
import { Objeto } from '../../services/modelos';
import { TarjetaItem } from '../tarjeta-item/tarjeta-item';

@Component({
  selector: 'app-lista-items',
  imports: [TarjetaItem],
  templateUrl: './lista-items.html',
})
export class ListaItems {
  readonly objetos = input.required<Objeto[]>();
  readonly favoritos = input.required<string[]>();
  readonly alternarFavorito = output<string>();
}
