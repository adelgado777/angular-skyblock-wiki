import { Component, OnInit, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { EstadoCarga } from '../../components/estado-carga/estado-carga';
import { SkyblockService } from '../../services/skyblock.service';

@Component({
  selector: 'app-habilidades',
  imports: [EstadoCarga, DecimalPipe],
  templateUrl: './habilidades.html',
})
export class Habilidades implements OnInit {
  protected readonly api = inject(SkyblockService);

  ngOnInit(): void {
    this.api.cargarHabilidades();
  }
}
