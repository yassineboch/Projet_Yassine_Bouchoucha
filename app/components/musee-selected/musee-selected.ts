import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ServiceMusee } from '../../services/service-musee';
import { Musee } from '../../models/musee';
import { JsonPipe, CommonModule, AsyncPipe } from '@angular/common';
import { Conversion } from '../../services/conversion';
import { Observable } from 'rxjs';
import { PrixPipe } from '../../pipes/prix-pipe';

@Component({
  selector: 'app-musee-selected',
  imports: [ReactiveFormsModule, JsonPipe, CommonModule,PrixPipe],
  templateUrl: './musee-selected.html',
  styleUrl: './musee-selected.css'
})
export class MuseeSelected implements OnInit {
 conversion:Conversion=inject(Conversion);
 devises$! : Observable<any>;
 montantConverti! : number
  id: string = '';
  musee?: Musee;
  museeForm!: FormGroup;
  conv!: FormGroup;
  form = false;
  private readonly serviceMusee: ServiceMusee = inject(ServiceMusee);
  private readonly route: ActivatedRoute = inject(ActivatedRoute);
  private readonly fb: FormBuilder = inject(FormBuilder);
  from!:string;
  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.serviceMusee.getMuseeById(this.id).subscribe(
      data => {
        this.musee = data;
        this.initForm();
      }
    );
    this.devises$= this.conversion.getSupportedCurrencies();
    this.conv = this.fb.nonNullable.group({
      to : ['USD'],
    }
    )
    this.conversion.convert('EUR','TND',20).subscribe(
      data => console.log(data)
    )
  }
  initForm() {
    this.museeForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      date: [new Date().toString(), Validators.required],
      message: ['', [Validators.required, Validators.minLength(3)]],
      comments: this.fb.array([])
    });
  }

  get commentsArray(): FormArray {
    return this.museeForm.get('comments') as FormArray;
  }

  onAddComments() {
    let comment = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      date: [new Date().toString],
      message: ['', [Validators.required, Validators.minLength(3)]]
    });
    this.commentsArray.push(comment);
  }
convert(){
  this.conversion.convert('TND',this.conv.controls["to"].value, this.musee?.prixEntree || 10).subscribe(
    data => this.montantConverti = data.result.convertedAmount
  )
}
  onSubmit() {
    if (!this.musee) return;
     let newComment = this.museeForm.value;
    this.musee.Comments.push(newComment);
    console.log('Commentaire ajouté :', newComment);
    this.museeForm.reset({
      nom: '',
      date: new Date().toString(),
      message: ''
    });
    this.form = false;
  }

  afficherFormulaire() {
    this.form = !this.form;
  }
}
