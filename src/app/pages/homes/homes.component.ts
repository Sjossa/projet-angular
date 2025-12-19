// homes.component.ts
import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-homes',
  standalone: true,
  templateUrl: './homes.component.html',
  styleUrl: './homes.component.scss'
})
export class HomesComponent implements OnInit {

  posts: any[] = [];
  private api = inject(ApiService);
  private auth = inject(AuthService);


ngOnInit(): void {
  const userId = this.auth.getUserId();
  if (!userId) {
    console.error('Utilisateur non connecté');
    return;
  }

  this.api.getPosts().subscribe({
    next: data => {
      this.posts = data.filter(post => post.userId === userId);
    },
    error: err => console.error(err)
  });
}

}
