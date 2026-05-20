import { Component, inject, OnInit } from '@angular/core';
import { PlanetaService } from '../../services/planetas.service';
import { PlanetasList } from "../../components/planetas-list/planetas-list.component";

@Component({
  selector: 'planetas-pages',
  imports: [PlanetasList],
  templateUrl: './planetas-pages.html',
  styleUrl: './planetas-pages.css',
})
export default class PlanetasPages implements OnInit{
  planetaService = inject(PlanetaService);

  ngOnInit() {
    this.planetaService.loadPlaneta();
  }
}
