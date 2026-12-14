import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap, tap } from 'rxjs';

import { EquipeService } from '../../services/equipe.service';

@Component({
  imports: [RouterLink],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
    private route = inject(ActivatedRoute);
    private equipeService = inject(EquipeService);

    chargement = signal(true);

    profil = toSignal(
        this.route.paramMap.pipe(
            tap(() => this.chargement.set(true)),

            switchMap(params => {
                const slug = params.get('slug');

                if (!slug) {
                    return of(undefined);
                }

                return this.equipeService.getPersonne(slug);
            }),

            tap(() => this.chargement.set(false)),

            catchError(() => {
                this.chargement.set(false);
                return of(undefined);
            })
        ),
        { initialValue: undefined }
    );

    getPhotoUrl(photo: string): string {
        return new URL(
            photo.replace(/^\/+/, ''),
            document.baseURI
        ).href;
    }
}
