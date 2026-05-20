import { inject, Injectable, signal } from "@angular/core";
import { Personaje } from "../interfaces/personajes.interface";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../environments/environment";
import { PersonajeMapper } from "../mapper/personaje.mapper";
import { PersonajeResponse } from "../interfaces/api-personajes.interface";
import { OriginPlanet, TransformacionResponse } from "../interfaces/api-transformaciones.interface";

@Injectable({ providedIn: "root"})
export class PersonajeService {
    private http = inject(HttpClient);
    
    paginaPersonajes = signal<Personaje[]>([]);
    personajesLoading = signal(true);

    // Se encarga de buscar los personajes en la API y de mostrar la cantidad indicada en el limite
    loadPersonajes() {
        this.http.get<PersonajeResponse>(`${environment.apiUrl}characters`, {
            params: {
                limit: "1000",
            },
        })

        // Usa el mapper para revisar todos los personajes para poner mostrarlos
        .subscribe((resp) => {
            const personajes = PersonajeMapper.mapPersonajesItemsToGifArray(resp.items);
            this.paginaPersonajes.set(personajes);
            this.personajesLoading.set(false);
            console.log({personajes});
        })
    }

    // Obtiene la informacion de los personajes, que esta en el apartado de las transformaciones, mediante el id de cada personaje
    getPersonajeDetalles(personajeId: number) {
        return this.http.get<TransformacionResponse>(
            `${environment.apiUrl}characters/${personajeId}`
        );
    }

    // Obtiene el planeta de origen de cada personaje mediante el id
    getOriginPlanet(personajeId: number) {
        return this.http.get<OriginPlanet>(
            `${environment.apiUrl}characters/${personajeId}`
        );
    }

    // Obtiene la transformacion de cada personaje mediante el id
    getTransformations(personajeId: number) {
        return this.http.get<TransformacionResponse>(
            `${environment.apiUrl}characters/${personajeId}`
        );
    }
    
}