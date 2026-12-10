import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormularioApunte } from '../../components/formulario-apunte/formulario-apunte';
import { ApuntesService } from '../../services/apuntes.service';

@Component({
  selector: 'app-apuntes',
  imports: [FormularioApunte, DatePipe],
  templateUrl: './apuntes.html',
})
export class Apuntes {
  protected readonly servicio = inject(ApuntesService);
}
