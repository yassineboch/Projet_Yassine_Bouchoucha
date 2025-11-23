import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceMusee } from '../../services/service-musee';
import { Musee } from '../../models/musee';
import { MenuAdmin } from '../menu-admin/menu-admin';

@Component({
  selector: 'app-admin-dashboard',
  imports: [ReactiveFormsModule,MenuAdmin],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  fb : FormBuilder= inject(FormBuilder);
  serviceMusee : ServiceMusee = inject(ServiceMusee);
  musees: Musee[] = [];
  museeForm!: FormGroup;
  ok = false;
  ngOnInit() {
    this.museeForm = this.fb.group({
      id: [''],
      nom: ['', Validators.required],
      localisation: ['', Validators.required],
      photo: ['', Validators.required],
      dateOuverture: ['', Validators.required],
      prixEntree: ['', Validators.required]
    });

    this.charger();
  }

  charger() {
    this.serviceMusee.getMusee().subscribe(data => {
      this.musees = data;
    });
  }

  submit() {
    if (this.ok) {
      this.serviceMusee.miseAjour(this.museeForm.value).subscribe(() => {
        this.charger();
        this.museeForm.reset();
        this.ok = false;
      });
    } else {
      this.serviceMusee.ajouter(this.museeForm.value).subscribe(() => {
        this.charger();
        this.museeForm.reset();
      });
    }
  }

  edit(musee: Musee) {
    this.museeForm.setValue({
      id: musee.id,
      nom: musee.nom,
      localisation: musee.localisation,
      photo: musee.photo,
      dateOuverture: musee.dateOuverture,
      prixEntree: musee.prixEntree
    });
    this.ok = true;
  }

  delete(id: string) {
    this.serviceMusee.supprimer(id).subscribe(() => {
      this.charger();
    });
  }

  cancel() {
    this.museeForm.reset();
    this.ok = false;
  }
}
