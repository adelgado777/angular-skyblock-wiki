import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './components/cabecera/cabecera';
import { FavoritosService } from './services/favoritos.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera],
  template: `
    <app-cabecera [numFavoritos]="favoritos.ids().length" />
    <main class="contenedor">
      <router-outlet />
    </main>
    <footer class="pie">
      Datos de la API pública de Hypixel · Wiki no oficial hecha con Angular para clase de DAW
    </footer>
  `,
})
export class App {
  protected readonly favoritos = inject(FavoritosService);
}
