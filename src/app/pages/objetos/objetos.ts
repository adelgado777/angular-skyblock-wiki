import { Component, OnInit, computed, inject, linkedSignal, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { Buscador } from '../../components/buscador/buscador';
import { ListaItems } from '../../components/lista-items/lista-items';
import { EstadoCarga } from '../../components/estado-carga/estado-carga';
import { SkyblockService } from '../../services/skyblock.service';
import { FavoritosService } from '../../services/favoritos.service';

const POR_PAGINA = 48;

@Component({
  selector: 'app-objetos',
  imports: [Buscador, ListaItems, EstadoCarga, DecimalPipe],
  templateUrl: './objetos.html',
})
export class Objetos implements OnInit {
  protected readonly api = inject(SkyblockService);
  protected readonly favoritos = inject(FavoritosService);

  protected readonly texto = signal('');
  protected readonly rareza = signal('');
  protected readonly categoria = signal('');
  protected readonly soloFavoritos = signal(false);

  protected readonly categorias = computed(() =>
    [...new Set(this.api.objetos().map((o) => o.categoria))].sort(),
  );

  protected readonly filtrados = computed(() => {
    const q = this.texto().trim().toLowerCase();
    const favs = this.favoritos.ids();
    return this.api
      .objetos()
      .filter(
        (o) =>
          (!q || o.nombre.toLowerCase().includes(q)) &&
          (!this.rareza() || o.rareza === this.rareza()) &&
          (!this.categoria() || o.categoria === this.categoria()) &&
          (!this.soloFavoritos() || favs.includes(o.id)),
      );
  });

  // Vuelve a 48 cada vez que cambia el filtro.
  protected readonly limite = linkedSignal({
    source: this.filtrados,
    computation: () => POR_PAGINA,
  });
  protected readonly visibles = computed(() => this.filtrados().slice(0, this.limite()));

  ngOnInit(): void {
    this.api.cargarObjetos();
  }

  protected mostrarMas(): void {
    this.limite.update((n) => n + POR_PAGINA);
  }
}
