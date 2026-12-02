
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Equipe, EquipeResponse } from '../models/equipe.model';

@Injectable({
    providedIn: 'root'
})
export class EquipeService {

    private http = inject(HttpClient);

    getEquipe(): Observable<Equipe[]> {
        return this.http
            .get<EquipeResponse>('/assets/data/equipe.json')
            .pipe(
                map(response => response.equipe)
            );
    }

    getPersonne(slug: string): Observable<Equipe | undefined> {
        return this.getEquipe().pipe(
            map(equipe => equipe.find(personne => personne.slug === slug))
        );
    }
}
