import { Component, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { ApiService } from '../../services/api.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [MatTabsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {

  users: any[] = [];
  posts: any[] = [];
  products : any[] = []


  constructor(private api: ApiService) {}

ngOnInit(): void {
  this.api.getUser().subscribe({
    next: (users: any[]) => {
      this.users = users;
    },
    error: err => console.error(err)
  });


  this.api.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts.filter((post: any) => post.userId);
      },
      error: (err) => console.error(err),
    })

    this.api.getpProduit().subscribe({
        next : (products) =>{
            this.products = products.filter((products : any) => products.id);
        }, error: (err) => console.error(err),
    })
}

;

}
