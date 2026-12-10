import { Component, input, output } from '@angular/core';
import { EstadoCarga as Estado } from '../../services/modelos';

@Component({
  selector: 'app-estado-carga',
  template: `
    @switch (estado()) {
      @case ('cargando') {
        <div class="estado">
          <div class="cargador" aria-hidden="true"><span></span><span></span><span></span></div>
          <p>Cargando datos de la API de Hypixel…</p>
        </div>
      }
      @case ('error') {
        <div class="estado estado--error" role="alert">
          <p><b>No se han podido cargar los datos.</b></p>
          <p class="estado__detalle">{{ error() }}</p>
          <button type="button" class="boton" (click)="reintentar.emit()">Reintentar</button>
        </div>
      }
    }
  `,
})
export class EstadoCarga {
  readonly estado = input.required<Estado>();
  readonly error = input('');
  readonly reintentar = output<void>();
}
