import { Routes } from '@angular/router';
import { AdminComponent } from './pages/admin/admin.component';

import { InfoUserComponent } from './pages/info-user/info-user.component';

export const routes: Routes = [
  { path: '', component: AdminComponent },

  { path: 'admin', component: AdminComponent },
  { path: 'info/:id', component: InfoUserComponent },
];
