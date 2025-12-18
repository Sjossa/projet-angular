import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomesComponent } from './pages/homes/homes.component';



export const routes: Routes = [
    {path:"",component : LoginComponent},

    {path: "HOMES", component : HomesComponent}
];
