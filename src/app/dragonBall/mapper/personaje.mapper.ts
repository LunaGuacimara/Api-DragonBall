import { apiItem } from "../interfaces/api-personajes.interface";
import { Personaje } from "../interfaces/personajes.interface";

export class PersonajeMapper {
    static mapPersonajeItem(item: apiItem): Personaje {
        return {
            id: item.id,
            name: item.name,
            ki: item.ki,
            maxKi: item.maxKi,
            race: item.race,
            gender: item.gender,
            description: item.description,
            image: item.image,
            affiliation: item.affiliation,
            
        };
    }
    
    static mapPersonajesItemsToGifArray(items: apiItem[]): Personaje[] {
        return items.map(this.mapPersonajeItem);
    }
}