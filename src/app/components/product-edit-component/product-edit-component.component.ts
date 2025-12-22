import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit-component.component.html',
  styleUrl: './product-edit-component.component.scss',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class ProductEditComponent {
  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ProductEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.productForm = this.fb.group({
      title: [data?.title || '', Validators.required],
      description: [data?.description || '', Validators.required],
      price: [data?.price || 0, [Validators.required, Validators.min(0)]],
      stock: [data?.stock || 0, [Validators.required, Validators.min(0)]],
      category: [data?.category || '', Validators.required],
      tags: [data?.tags?.join(', ') || ''],
    });
  }

  save() {
    if (this.productForm.valid) {
      const updated = {
        ...this.data,
        ...this.productForm.value,
        tags: this.productForm.value.tags
          .split(',')
          .map((t: string) => t.trim()),
      };
      this.dialogRef.close(updated);
    }
  }
}
