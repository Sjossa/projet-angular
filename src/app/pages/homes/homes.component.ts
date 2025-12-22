// homes.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-homes',
  standalone: true,
  templateUrl: './homes.component.html',
  styleUrl: './homes.component.scss',
})
export class HomesComponent implements OnInit {
  posts: any[] = [];

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userId = this.auth.getUserId();
    if (!userId) {
      console.error('Utilisateur non connecté');
      this.router.navigate(['']);

      return;
    }

    this.api.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts.filter((post: any) => post.userId);
      },
      error: (err) => console.error(err),
    });

    
  }
}
