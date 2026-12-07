import { Component, inject } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { toSignal } from '@angular/core/rxjs-interop';
import { EquipeService } from '../../services/equipe.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Header, Footer, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {

  private equipeService = inject(EquipeService);

    equipe = toSignal(
        this.equipeService.getEquipe(),
        { initialValue: [] }
    );
}
