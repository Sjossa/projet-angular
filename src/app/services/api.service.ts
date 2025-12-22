import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);

//   login(username: string): Observable<{ token: string }> {
//     return this.http.get<any>('https://dummyjson.com/users').pipe(
//       map((res) => {
//         const user = res.users.find((u: any) => u.username === username);

//         if (!user) {
//           throw new Error('Utilisateur inconnu');
//         }

//         const token = btoa(
//           JSON.stringify({
//             sub: user.id,
//             exp: Date.now() + 60 * 60 * 1000,
//           })
//         );

//         return { token, user };
//       })
//     );
//   }

  getPosts() {
    return this.http
      .get<any>('https://dummyjson.com/posts')
      .pipe(map((res) => res.posts));
  }

  getUser(): Observable<any[]> {
    return this.http
      .get<any>('https://dummyjson.com/users')
      .pipe(map((res) => res.users));
  }

  getSingleUser(id: number): Observable<any> {
    return this.http.get<any>(`https://dummyjson.com/users/${id}`);
  }

  getSinglePost(id: number): Observable<any> {
    return this.http.get<any>(`https://dummyjson.com/posts/${id}`);
  }

  getProduit(): Observable<any> {
    return this.http
      .get<any>('https://dummyjson.com/products')
      .pipe(map((res) => res.products));
  }

  getSingleProduit(id:number): Observable<any> {
    return this.http.get<any>(`https://dummyjson.com/product/${id}`);
  }

  getComment(id : number): Observable<any>{
    return this.http.get<any>(`https://dummyjson.com/posts/${id}/comments`)
  }
  DeleteProdui(id: number): Observable<any>{
   return this.http.delete<any>(`https://dummyjson.com/product/${id}`)


  }

  updateProduct(id: number, data: any): Observable<any> {
    return this.http.put(`https://dummyjson.com/product/${id}`, data);
  }

addProduct(data: any): Observable<any> {
  return this.http.post<any>('https://dummyjson.com/products/add', data);
}

}
