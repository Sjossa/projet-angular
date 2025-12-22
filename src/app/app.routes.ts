import { Routes } from '@angular/router';
import { AdminComponent } from './pages/admin/admin.component';
import { HomesComponent } from './pages/homes/homes.component';
import { InfoUserComponent } from './pages/info-user/info-user.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminService } from './services/admin.service';

export const routes: Routes = [
  { path: '', component: AdminComponent },

  { path: 'homes', component: HomesComponent, canActivate: [AdminService] },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'info/:id', component: InfoUserComponent },
];
