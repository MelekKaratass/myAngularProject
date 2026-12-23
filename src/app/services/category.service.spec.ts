import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Category } from '../models/category';
import { CategoryService } from './category.service';

describe('CategoryService', () => {
  let service: CategoryService;
  let httpTestingController: HttpTestingController;

  const category: Category = { categoryId: 1, categoryName: 'Beverages' };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(CategoryService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('requests all categories', () => {
    service.getCategories().subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}getall`);
    expect(request.request.method).toBe('GET');
    request.flush({ data: [category], success: true, message: 'ok' });
  });

  it('posts a new category to the add endpoint', () => {
    const newCategory = { categoryName: category.categoryName };
    service.addCategory(newCategory).subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}add`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newCategory);
    request.flush({ success: true, message: 'ok' });
  });

  it('posts the selected category to the delete endpoint', () => {
    service.deleteCategory(category).subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}delete`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(category);
    request.flush({ success: true, message: 'ok' });
  });
});
