import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm!: FormGroup;

  private fb = inject(FormBuilder);
  private api = inject(ApiService);
  private auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required]
    });

    const userId = this.auth.getUserId();
    if(userId){
        this.router.navigate(['/homes']);
        return
    }
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const { username } = this.loginForm.value;

    this.api.login(username).subscribe({
      next: (res) => {
        this.auth.setToken(res.token);
        this.router.navigate(['/homes']);
      },
      error: () => console.error('Connexion refusée')
    });
  }
}
