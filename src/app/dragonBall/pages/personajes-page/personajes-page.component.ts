import { Component, inject, OnInit } from '@angular/core';
import { PersonajeService } from '../../services/personajes.service';
import { CommonModule } from '@angular/common';
import { PersonajesList } from '../../components/personajes-list/personajes-list.component'

@Component({
  selector: 'personajes-page',
  imports: [CommonModule, PersonajesList],
  templateUrl: './personajes-page.html',
  styleUrl: './personajes-page.css',
})
export default class PersonajesPage implements OnInit {
  personajeService = inject(PersonajeService);

  ngOnInit() {
    this.personajeService.loadPersonajes();
  }
}