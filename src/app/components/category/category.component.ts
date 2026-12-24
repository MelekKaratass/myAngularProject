import { ChangeDetectorRef, Component, OnInit, Signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../services/auth.service';


@Component({
    selector: 'app-category',
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './category.component.html'
})
export class CategoryComponent implements OnInit {

  categories: Category[] = [];
  currentCategory: Category | null = null;
  dataLoaded = false;
  errorMessage = '';
  actionErrorMessage = '';
  newCategoryName = '';
  addingCategory = false;
  deletingCategoryIds = new Set<number>();
  readonly isAuthenticated: Signal<boolean>;

  constructor(
    private categoryService: CategoryService,
    private toastrService: ToastrService,
    private router: Router,
    private changeDetectorRef: ChangeDetectorRef,
    private authService: AuthService
  ) {
    this.isAuthenticated = this.authService.isAuthenticated;
  }

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories(): void {
    this.dataLoaded = false;
    this.errorMessage = '';
    this.categoryService.getCategories().subscribe({
      next: response => {
        this.dataLoaded = true;
        if (!response.success) {
          this.categories = [];
          this.errorMessage = response.message || 'Kategoriler yüklenemedi.';
          this.changeDetectorRef.markForCheck();
          return;
        }
        this.categories = response.data;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.categories = [];
        this.errorMessage = 'Kategoriler yüklenirken bir hata oluştu.';
        this.dataLoaded = true;
        this.changeDetectorRef.markForCheck();
      }
    })
  }
  setCurrentCategory(category: Category) {
    this.currentCategory = category;
  }

  clearCurrentCategory() {
    this.currentCategory = null;
  }

  addCategory(): void {
    const categoryName = this.newCategoryName.trim();
    if (this.addingCategory || !categoryName) {
      return;
    }

    this.actionErrorMessage = '';
    this.addingCategory = true;
    this.categoryService.addCategory({ categoryName }).subscribe({
      next: response => {
        this.addingCategory = false;
        if (response.body?.success === false) {
          this.actionErrorMessage = response.body.message || 'Kategori eklenemedi.';
          this.changeDetectorRef.markForCheck();
          return;
        }

        this.newCategoryName = '';
        this.toastrService.success(response.body?.message || 'Kategori eklendi.');
        this.changeDetectorRef.markForCheck();
        this.getCategories();
      },
      error: error => {
        this.addingCategory = false;
        this.actionErrorMessage = this.getHttpErrorMessage(error, 'Kategori eklenemedi.');
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  deleteCategory(category: Category, event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.deletingCategoryIds.has(category.categoryId) ||
      !window.confirm(`"${category.categoryName}" kategorisini silmek istiyor musunuz?`)) {
      return;
    }

    this.deletingCategoryIds.add(category.categoryId);
    this.actionErrorMessage = '';
    this.categoryService.deleteCategory(category).subscribe({
      next: response => {
        this.deletingCategoryIds.delete(category.categoryId);
        if (response.body?.success === false) {
          this.actionErrorMessage = response.body.message || 'Kategori silinemedi.';
          this.changeDetectorRef.markForCheck();
          return;
        }

        this.categories = this.categories.filter(item => item.categoryId !== category.categoryId);
        if (this.currentCategory?.categoryId === category.categoryId) {
          this.clearCurrentCategory();
          void this.router.navigate(['/products']);
        }
        this.toastrService.success(response.body?.message || 'Kategori silindi.');
        this.changeDetectorRef.markForCheck();
      },
      error: error => {
        this.deletingCategoryIds.delete(category.categoryId);
        this.actionErrorMessage = this.getHttpErrorMessage(error, 'Kategori silinemedi.');
        this.changeDetectorRef.markForCheck();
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