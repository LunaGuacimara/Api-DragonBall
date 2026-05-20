import { Component, input, signal } from '@angular/core';
import { Planeta } from '../../interfaces/planetas.interface';

@Component({
  selector: 'planetas-list',
  imports: [],
  templateUrl: './planetas-list.html',
  styleUrl: './planetas-list.css'
})
export class PlanetasList {
  planeta = input<Planeta[]>();

  planetaSeleccionado = signal<any | null>(null);

  abrirVentana(planeta: any) {
    this.planetaSeleccionado.set(planeta);
  }

  cerrarVentana() {
    this.planetaSeleccionado.set(null);
  }
}
