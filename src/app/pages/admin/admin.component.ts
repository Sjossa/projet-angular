import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';
import { RouterLink } from '@angular/router';
import { ProductEditComponent } from '../../components/product-edit-component/product-edit-component.component';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [MatTabsModule, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  users: any[] = [];
  posts: any[] = [];
  products: any[] = [];

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.api.getUser().subscribe({
      next: (users: any[]) => (this.users = users),
      error: (err) => console.error(err),
    });

    this.api.getPosts().subscribe({
      next: (posts) => (this.posts = posts.filter((p: any) => p.userId)),
      error: (err) => console.error(err),
    });

    this.api.getProduit().subscribe({
      next: (products) => (this.products = products.filter((p: any) => p.id)),
      error: (err) => console.error(err),
    });
  }

  deleteProduct(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
      this.api.DeleteProdui(id).subscribe({
        next: () => {
          this.products = this.products.filter((p) => p.id !== id);
          console.log('Produit supprimé');
        },
        error: (err) => console.error('Erreur lors de la suppression', err),
      });
    }
  }

  editProduct(product: any) {
    const dialogRef = this.dialog.open(ProductEditComponent, {
      width: '600px',
      data: { ...product },
    });

    dialogRef.afterClosed().subscribe((updatedProduct: any) => {
      if (updatedProduct) {
        const index = this.products.findIndex((p) => p.id === product.id);
        if (index > -1) this.products[index] = updatedProduct;

        this.api.updateProduct(product.id, updatedProduct).subscribe({
          next: (res) => {
            console.log('Produit mis à jour côté API', res);
          },
          error: (err) => console.error(err),
        });
      }
    });
  }

  addProduct() {
    const dialogRef = this.dialog.open(ProductEditComponent, {
      width: '600px',
      data: null,
    });

    dialogRef.afterClosed().subscribe((newProduct: any) => {
      if (newProduct) {
        this.api.addProduct(newProduct).subscribe({
          next: (createdProduct) => {
            this.products.push(createdProduct);
          },
          error: (err) => console.error('Erreur lors de l’ajout', err),
        });
      }
    });
  }
}
