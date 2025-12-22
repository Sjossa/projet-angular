import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService  implements CanActivate{

  constructor(
        private auth: AuthService,
        private router: Router
      ) {}

  canActivate(): boolean{
         const userId = this.auth.getUserId();

         if (!userId) {
      this.router.navigate(['']);

      return false;
    }

    return true
    }
}
