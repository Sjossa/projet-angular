// api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);

  login(username: string): Observable<{ token: string }> {
    return this.http
      .get<any[]>('https://jsonplaceholder.typicode.com/users')
      .pipe(
        map(users => {
          const user = users.find(u => u.username === username);

          if (!user) {
            throw new Error('Utilisateur inconnu');
          }

          const token = btoa(JSON.stringify({
            sub: user.id,
            exp: Date.now() + 60 * 60 * 1000
          }));

          return { token ,user};
        })
      );
  }


  getPosts(): Observable<any[]> {
    return this.http.get<any[]>(
      'https://jsonplaceholder.typicode.com/posts'
    );
  }
}
