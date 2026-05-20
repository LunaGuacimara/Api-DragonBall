import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Planeta } from "../interfaces/planetas.interface";
import { PlanetaResponse } from "../interfaces/api-planeta.interface";
import { environment } from "../../../environments/environment";
import { PlanetaMapper } from "../mapper/planeta.mapper";

@Injectable({ providedIn: "root"})
export class PlanetaService {
    private http = inject(HttpClient);
    
    paginaPlanetas = signal<Planeta[]>([]);
    planetasLoading = signal(true);

    loadPlaneta() {
        this.http.get<PlanetaResponse>(`${environment.apiUrl}planets`, {
            params: {
                limit: "1000",
            },
        })
            
        .subscribe((resp) => {
            const planetas = PlanetaMapper.mapPlanetaItemsToGifArray(resp.items);
            this.paginaPlanetas.set(planetas);
            this.planetasLoading.set(false);
            console.log({planetas});
        })
    }
    

}