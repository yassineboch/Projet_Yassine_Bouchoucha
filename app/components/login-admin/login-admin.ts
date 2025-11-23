import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ServiceAdmin } from '../../services/service-admin';

@Component({
  selector: 'app-login-admin',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login-admin.html',
  styleUrls: ['./login-admin.css'], // pluriel
})
export class LoginAdmin implements OnInit {
  fb: FormBuilder = inject(FormBuilder);
  router: Router = inject(Router);
  serviceAdmin: ServiceAdmin = inject(ServiceAdmin);

  loginForm!: FormGroup;
  errorMsg = '';

  ngOnInit() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

 login() {
  this.serviceAdmin.guard(
    this.loginForm.value.username,
    this.loginForm.value.password
  ).subscribe(reponse => {

    if (reponse) {
      this.router.navigate(['/admin-dashboard']);
    } else {
      alert('Login ou mot de passe incorrect');
    }

  });
}

    
  
}
