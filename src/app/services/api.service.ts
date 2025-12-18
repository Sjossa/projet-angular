import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);


 login(username: string) {

  return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').pipe(
    map(users => {
      const user = users.find(u => u.username === username);
      if (user) {
        return { token: 'mock-token-123' }; // simule un token
      } else {
        throw new Error('Utilisateur inconnu');
      }
    })
  );
}


  // Méthodes pour tester JSONPlaceholder
  getPost(): Observable<any> {
    return this.http.get('https://jsonplaceholder.typicode.com/posts');
  }

  createPost(post: any): Observable<any> {
    return this.http.post('https://jsonplaceholder.typicode.com/posts', post);
  }
}
