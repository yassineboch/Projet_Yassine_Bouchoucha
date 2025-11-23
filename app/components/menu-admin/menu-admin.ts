import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu-admin',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './menu-admin.html',
  styleUrl: './menu-admin.css',
})
export class MenuAdmin {
  router:Router=inject(Router)
 onDisconnect(){
 localStorage.setItem("state","disconnected");
  this.router.navigate(['/loginAdmin']);
  window.location.reload()
 }
 }
