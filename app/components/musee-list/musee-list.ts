import { Component, inject, NgModule, OnInit } from '@angular/core';
import { ServiceMusee } from '../../services/service-musee';
import { Musee } from '../../models/musee';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MuseeItems } from '../musee-items/musee-items';

@Component({
  selector: 'app-musee-list',
  templateUrl: './musee-list.html',
    imports: [FormsModule,RouterLink,MuseeItems],
    standalone: true, 

})
export class MuseeList implements OnInit {
  serviceMusee = inject(ServiceMusee);
  musees: Musee[] = [];
  allMusees: Musee[] = [];
  nom = "";
  localisation = "";
  ngOnInit(): void {
    this.serviceMusee.getMusee().subscribe(data => {
      this.musees = data;
      this.allMusees = data;
    });
  }
  chercher() {
    this.serviceMusee.chercher(this.nom, this.localisation).subscribe(res => {
      this.musees = res;
    });
  }
  reset() {
    this.nom = "";
    this.localisation = "";
    this.musees = this.allMusees;
  }
}
