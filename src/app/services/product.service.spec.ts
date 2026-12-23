import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Product } from '../models/product';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let httpTestingController: HttpTestingController;

  const product: Product = {
    productId: 1,
    categoryId: 2,
    productName: 'Tea',
    unitsInStock: 8,
    unitPrice: 3.5
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ProductService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpTestingController.verify());

  it('requests all products', () => {
    service.getProducts().subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}products/getall`);
    expect(request.request.method).toBe('GET');
    request.flush({ data: [product], success: true, message: 'ok' });
  });

  it('requests products for the selected category', () => {
    service.getProductsByCategory(2).subscribe();

    const request = httpTestingController.expectOne(
      `${service.apiUrl}products/getbycategory?categoryId=2`
    );
    expect(request.request.method).toBe('GET');
    request.flush({ data: [product], success: true, message: 'ok' });
  });

  it('posts a new product to the add endpoint', () => {
    const newProduct = {
      categoryId: product.categoryId,
      productName: product.productName,
      unitsInStock: product.unitsInStock,
      unitPrice: product.unitPrice
    };
    service.addProduct(newProduct).subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}products/add`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newProduct);
    request.flush({ success: true, message: 'ok' });
  });

  it('posts the selected product to the delete endpoint', () => {
    service.deleteProduct(product).subscribe();

    const request = httpTestingController.expectOne(`${service.apiUrl}products/delete`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(product);
    request.flush({ success: true, message: 'ok' });
  });
});
