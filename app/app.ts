import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './components/menu/menu';
import { MenuAdmin } from './components/menu-admin/menu-admin';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MenuAdmin,Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  ngOnInit(): void {
  this.admin = localStorage.getItem('state');
  }
  protected readonly title = signal('Projet_Yassine_Bouchoucha');
  admin!:string | null;

}
