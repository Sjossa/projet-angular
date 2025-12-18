import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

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
  private router = inject(Router);


  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const { username} = this.loginForm.value;

      this.api.login(username).subscribe({
        next: (response) => {
          localStorage.setItem('token', response.token);
          console.log('Connexion réussie !');
          this.router.navigate(['HOMES']);

        },
        error: (err) => console.error('Échec de la connexion', err)
      });
    } else {
      console.warn('Formulaire invalide');
    }
  }
}
