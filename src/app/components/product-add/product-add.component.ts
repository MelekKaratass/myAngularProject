import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css'
})
export class ProductAddComponent implements OnInit {
  productAddForm!: FormGroup<{
    productName: FormControl<string>;
    categoryId: FormControl<number | null>;
    unitsInStock: FormControl<number | null>;
    unitPrice: FormControl<number | null>;
  }>;
  categories: Category[] = [];
  categoriesLoaded = false;
  categoryErrorMessage = '';
  errorMessage = '';
  adding = false;

  constructor(
    private formBuilder: FormBuilder,
    private categoryService: CategoryService,
    private productService: ProductService,
    private toastrService: ToastrService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.createProductAddForm();
    this.loadCategories();
  }

  createProductAddForm(): void {
    this.productAddForm = this.formBuilder.group({
      productName: this.formBuilder.nonNullable.control('', [
        Validators.required,
        Validators.maxLength(40)
      ]),
      categoryId: this.formBuilder.control<number | null>(null, Validators.required),
      unitsInStock: this.formBuilder.control<number | null>(null, [
        Validators.required,
        Validators.min(0)
      ]),
      unitPrice: this.formBuilder.control<number | null>(null, [
        Validators.required,
        Validators.min(0)
      ])
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: response => {
        this.categoriesLoaded = true;
        if (!response.success) {
          this.categoryErrorMessage = response.message || 'Kategoriler yüklenemedi.';
          return;
        }
        this.categories = response.data;
      },
      error: error => {
        this.categoriesLoaded = true;
        this.categoryErrorMessage = this.getHttpErrorMessage(
          error,
          'Kategoriler yüklenirken bir hata oluştu.'
        );
      }
    });
  }

  add(): void {
    if (this.adding) {
      return;
    }

    this.productAddForm.markAllAsTouched();
    if (this.productAddForm.invalid) {
      return;
    }

    const values = this.productAddForm.getRawValue();
    const productName = values.productName.trim();
    if (!productName || values.categoryId === null || values.unitsInStock === null || values.unitPrice === null) {
      this.errorMessage = 'Tüm alanları doğru şekilde doldurun.';
      return;
    }
    if (!this.categories.some(category => category.categoryId === values.categoryId)) {
      this.errorMessage = 'Geçerli bir kategori seçin.';
      return;
    }

    this.errorMessage = '';
    this.adding = true;
    this.productService.addProduct({
      productName,
      categoryId: values.categoryId,
      unitsInStock: values.unitsInStock,
      unitPrice: values.unitPrice
    }).subscribe({
      next: response => {
        this.adding = false;
        if (response.body?.success === false) {
          this.errorMessage = response.body.message || 'Ürün eklenemedi.';
          return;
        }

        this.toastrService.success(response.body?.message || 'Ürün başarıyla eklendi.');
        this.productAddForm.reset();
        void this.router.navigate(['/products']);
      },
      error: error => {
        this.adding = false;
        this.errorMessage = this.getHttpErrorMessage(
          error,
          'Ürün eklenirken bir hata oluştu.'
        );
      }
    });
  }

  private getHttpErrorMessage(error: unknown, fallback: string): string {
    if (!(error instanceof HttpErrorResponse)) {
      return fallback;
    }

    const body: unknown = error.error;
    if (body && typeof body === 'object' && 'message' in body &&
      typeof body.message === 'string' && body.message.trim()) {
      return body.message;
    }

    return error.status ? `${fallback} (HTTP ${error.status}).` : fallback;
  }
}
