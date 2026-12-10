import { Component, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RAREZAS } from '../../services/modelos';

@Component({
  selector: 'app-buscador',
  imports: [FormsModule],
  templateUrl: './buscador.html',
})
export class Buscador {
  // model() = enlace bidireccional con el padre: [(texto)]="..."
  readonly texto = model('');
  readonly rareza = model('');
  readonly categoria = model('');
  readonly soloFavoritos = model(false);
  readonly categorias = input<string[]>([]);

  protected readonly rarezas = RAREZAS;
}
