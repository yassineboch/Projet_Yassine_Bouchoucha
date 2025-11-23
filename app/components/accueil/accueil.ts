import { Component, OnInit, inject } from '@angular/core';
import { ServiceMusee } from '../../services/service-musee';
import { Musee } from '../../models/musee';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-accueil',
    imports: [RouterLink,RouterLinkActive],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil implements OnInit {

  musees: Musee[] = [];
  private readonly museeService = inject(ServiceMusee);

  ngOnInit(): void {
    this.museeService.getMusee().subscribe(data => {
      this.musees = data;
    });
  }
}
