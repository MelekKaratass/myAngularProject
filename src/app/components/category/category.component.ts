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
  constructor(private categoryService: CategoryService) { }
  ngOnInit(): void {
    this.getCategories();
  }
  getCategories() {
    this.categoryService.getCategories().subscribe(response => {
      this.categories = response.data
      this.dataLoaded = true;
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