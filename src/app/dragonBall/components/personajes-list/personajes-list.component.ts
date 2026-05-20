import { Component, effect, inject, Input, input, signal, Signal } from '@angular/core';
import { Personaje } from '../../interfaces/personajes.interface';
import { CommonModule } from '@angular/common';
import { PersonajeService } from '../../services/personajes.service';
import { OriginPlanet } from '../../interfaces/api-transformaciones.interface';

@Component({
  selector: 'personajes-list',
  imports: [CommonModule],
  templateUrl: './personajes-list.html',
  styleUrl: './personajes-list.css'
})
export class PersonajesList {

  personajeService = inject(PersonajeService);

  personaje = input<Personaje[]>();

  personajeSeleccionado = signal<any | null>(null);
  originPlanet = signal<OriginPlanet | null>(null);
  transformations = signal<any[]>([]);

  abrirVentana(personaje: any) {
    this.personajeSeleccionado.set(personaje);
  }

  cerrarVentana() {
    this.personajeSeleccionado.set(null);
  }

  // El efecto se encarga de que se cargen todos los datos del personaje y añade la informacion del planeta de origen y la transformacion.
  constructor() {
    effect(() => {
      const personaje = this.personajeSeleccionado();
      
      if (personaje) {
        this.personajeService.getPersonajeDetalles(personaje.id).subscribe((detalles) => {
          this.originPlanet.set(detalles.originPlanet);
          this.transformations.set(detalles.transformations || []);
        });
      }
      // Si no hay datos para ese personaje se añade informacion vacia para que no se muestre nada.
      else {
        this.originPlanet.set(null);
        this.transformations.set([]);
      }
    });
  }
}
