import { Affiliation, Gender } from "./api-personajes.interface";

export interface Personaje {
    id: number;
    name: string;
    ki: string;
    maxKi: string;
    race: string;
    gender: Gender;
    description: string;
    image: string;
    affiliation: Affiliation;
    
}

