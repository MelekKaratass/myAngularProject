import { Component, OnInit } from '@angular/core';
import { Category } from '../../models/category';
import { CategoryService } from '../../services/category.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {

  categories: Category[] = [];
  currentCategory: Category;
  dataLoaded = false;
  errorMessage = '';

  constructor(private categoryService: CategoryService) { }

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
          return;
        }
        this.categories = response.data;
      },
      error: () => {
        this.categories = [];
        this.errorMessage = 'Kategoriler yüklenirken bir hata oluştu.';
        this.dataLoaded = true;
      }
    })
  }
  setCurrentCategory(category: Category) {
    this.currentCategory = category;
  }

  getCurrentCategoryClass(category: Category) {
    if (category == this.currentCategory) {
      return "list-group-item active"
    }
    else {
      return "list-group-item"
    }
  }
  clearCurrentCategory() {
    this.currentCategory = { categoryId: 0, categoryName: "" };
  }
  getAllCategoryClass() {
    if (!this.currentCategory || this.currentCategory.categoryId == 0)
      return "list-group-item active"
    else
      return "list-group-item"
  }
}