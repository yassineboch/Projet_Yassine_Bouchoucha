import { Routes } from '@angular/router';
import { MuseeList } from './components/musee-list/musee-list';
import { MuseeSelected } from './components/musee-selected/musee-selected';
import { Accueil } from './components/accueil/accueil';
import { LoginAdmin } from './components/login-admin/login-admin';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { adminGuardGuard } from '../guards/admin-guard-guard';
import { ChangerMdp } from './components/changer-mdp/changer-mdp';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: Accueil },
  { path: 'musees', component: MuseeList },
  { path: 'loginAdmin', component: LoginAdmin },
  { path: 'ChangerMdp', component: ChangerMdp },
  { path: 'admin-dashboard', component: AdminDashboard , canActivate : [adminGuardGuard] },
  { path: 'musees/:id', component: MuseeSelected },
  { path: '**', redirectTo: 'accueil' } 
];
