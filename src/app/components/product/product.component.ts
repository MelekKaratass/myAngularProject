import { ChangeDetectorRef, Component, OnInit, Signal } from '@angular/core';
import { CommonModule } from "@angular/common";
import { HttpErrorResponse } from '@angular/common/http';
import { Product } from '../../models/product';

import { ProductService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { VatAddedPipe } from '../../pipes/vat-added.pipe';
import { FormsModule } from '@angular/forms';
import { FilterPipePipe } from '../../pipes/filter-pipe.pipe';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart.service';
import { Observable } from 'rxjs';
import { ListResponseModel } from '../../models/listResponseModel';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-product',
    imports: [CommonModule, VatAddedPipe, FormsModule, FilterPipePipe],
    templateUrl: './product.component.html'
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  dataLoaded = false;
  filterText = "";
  errorMessage = '';
  actionErrorMessage = '';
  deletingProductIds = new Set<number>();
  readonly isAuthenticated: Signal<boolean>;

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private cartService: CartService,
    private changeDetectorRef: ChangeDetectorRef,
    private authService: AuthService
  ) {
    this.isAuthenticated = this.authService.isAuthenticated;
  }

  ngOnInit(): void {

    this.activatedRoute.params.subscribe(params => {
      if (params["categoryId"]) {
        this.getProductsByCategory(params["categoryId"])
      }
      else {
        this.getProducts();
      }
    })

  }

  getProducts(): void {
    this.loadProducts(this.productService.getProducts());
  }

  getProductsByCategory(categoryId: number): void {
    this.loadProducts(this.productService.getProductsByCategory(categoryId));
  }

  private loadProducts(request: Observable<ListResponseModel<Product>>): void {
    this.dataLoaded = false;
    this.errorMessage = '';
    this.products = [];
    request.subscribe({
      next: response => {
        this.dataLoaded = true;
        if (!response.success) {
          this.errorMessage = response.message || 'Ürünler yüklenemedi.';
          this.changeDetectorRef.markForCheck();
          return;
        }
        this.products = response.data;
        this.changeDetectorRef.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Ürünler yüklenirken bir hata oluştu.';
        this.dataLoaded = true;
        this.changeDetectorRef.markForCheck();
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.toastrService.success("Sepete eklendi.", product.productName);
  }

  deleteProduct(product: Product): void {
    if (!window.confirm(`"${product.productName}" ürününü silmek istiyor musunuz?`)) {
      return;
    }

    this.deletingProductIds.add(product.productId);
    this.actionErrorMessage = '';
    this.productService.deleteProduct(product).subscribe({
      next: response => {
        this.deletingProductIds.delete(product.productId);
        if (response.body?.success === false) {
          this.actionErrorMessage = response.body.message || 'Ürün silinemedi.';
          this.changeDetectorRef.markForCheck();
          return;
        }

        this.products = this.products.filter(item => item.productId !== product.productId);
        this.toastrService.success(response.body?.message || 'Ürün silindi.');
        this.changeDetectorRef.markForCheck();
      },
      error: error => {
        this.deletingProductIds.delete(product.productId);
        this.actionErrorMessage = this.getHttpErrorMessage(error, 'Ürün silinemedi.');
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
