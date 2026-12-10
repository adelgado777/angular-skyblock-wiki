import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera.html',
})
export class Cabecera {
  // Dato que llega del padre (App).
  readonly numFavoritos = input.required<number>();
}
