import { Component, inject, OnInit } from '@angular/core';
import { ServiceAdmin } from '../../services/service-admin';
import { Admin } from '../../models/admin';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-changer-mdp',
  imports: [ReactiveFormsModule],
  templateUrl: './changer-mdp.html',
  styleUrl: './changer-mdp.css',
})
export class ChangerMdp implements OnInit {
admin! : Admin;
MdpForm!:FormGroup;
fb : FormBuilder = inject(FormBuilder);
serviceAdmin:ServiceAdmin=inject(ServiceAdmin);
ngOnInit(): void {
  this.serviceAdmin.getAdmin().subscribe(admin => {
    this.admin = admin;
    console.log(this.admin);
    this.MdpForm = this.fb.group({
      ancMdp: ['', Validators.required], 
      novMdp: ['', Validators.required]
    });
  });
}
changeMdp(){  
  if (this.MdpForm.get("ancMpd")?.value!=this.admin.password) {
    alert("Ancien mdp incorrect")
  }
  else{
  this.admin.password=this.MdpForm.get("novMdp")?.value;
    this.serviceAdmin.changerMdp(this.admin).subscribe(
      () => 
        alert("Modification de mot de passe faite avec succées")
    )
  }
}
}
