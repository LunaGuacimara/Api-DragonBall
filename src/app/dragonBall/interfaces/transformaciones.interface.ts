import { OriginPlanet } from "./api-transformaciones.interface";

export interface transformaciones {
    id: number;
    name: string;
    ki: string;
    maxKi: string;
    race: string;
    gender: string;
    description: string;
    image: string;
    affiliation: string;
    originPlanet: OriginPlanet;
    transformations: any[];
}
