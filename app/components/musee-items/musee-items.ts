import { Component, Input } from '@angular/core';
import { Musee } from '../../models/musee';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-musee-items',
  imports: [RouterLink],
  templateUrl: './musee-items.html',
  styleUrl: './musee-items.css',
})
export class MuseeItems {
  @Input() musee!: Musee;

}
