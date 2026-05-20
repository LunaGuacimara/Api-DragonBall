import { planetaItem } from "../interfaces/api-planeta.interface";
import { Planeta } from "../interfaces/planetas.interface";

export class PlanetaMapper {
    static mapPlanetaItem(item: planetaItem): Planeta {
        return {
            id: item.id,
            name: item.name,
            isDestroyed: item.isDestroyed,
            description: item.description,
            image: item.image,
        };
    }

    static mapPlanetaItemsToGifArray(items: planetaItem[]): Planeta[] {
        return items.map(this.mapPlanetaItem);
    }
}