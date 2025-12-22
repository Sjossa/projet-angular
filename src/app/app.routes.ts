import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { HomesComponent } from './pages/homes/homes.component';
import { AcceuilComponent } from './pages/acceuil/acceuil.component';
import { Component } from '@angular/core';
import { AdminService } from './services/admin.service';
import { AdminComponent } from './pages/admin/admin.component';
import { InfoUserComponent } from './pages/info-user/info-user.component';



export const routes: Routes = [
    {path:"",component : AcceuilComponent},

    {path: "homes", component : HomesComponent, canActivate:[AdminService]},
    {path: "login", component : LoginComponent, },
    {path: 'admin', component: AdminComponent},
    {path: 'info/:id', component: InfoUserComponent}
];
