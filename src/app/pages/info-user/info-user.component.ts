import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-info-user',
  templateUrl: './info-user.component.html',
  styleUrls: ['./info-user.component.scss'],
  standalone: true,
  imports: [RouterLink],
})
export class InfoUserComponent implements OnInit {
  id!: number;
  view: 'user' | 'posts' = 'user';
  user: any = null;
  posts: any = [];
  comments: any = []

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.id = +params.get('id')!;
      this.loadData();
    });

    this.route.queryParamMap.subscribe((queryParams) => {
      this.view = (queryParams.get('view') as 'user' | 'posts') || 'user';
      this.loadData();
    });
  }

  private loadData() {
    if (this.view === 'user') {
      this.api.getSingleUser(this.id).subscribe({
        next: (user) => {
          this.user = user;
        },
        error: (err) => console.error(err),
      });
    } else if (this.view === 'posts') {
      forkJoin({
        user: this.api.getSingleUser(this.id),
        posts: this.api.getSinglePost(this.id),
        comments : this.api.getComment(this.id)
      }).subscribe({
        next: ({ user, posts, comments }) => {
          this.user = user;
          this.posts = posts;
         this.comments = comments.comments
        },
        error: (err) => console.error(err),
      });
    }
  }
}
