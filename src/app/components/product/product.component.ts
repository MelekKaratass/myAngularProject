import { Component, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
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

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, VatAddedPipe, FormsModule, FilterPipePipe],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  dataLoaded = false;
  filterText = "";
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
    private toastrService: ToastrService,
    private cartService: CartService
  ) {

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
          return;
        }
        this.products = response.data;
      },
      error: () => {
        this.errorMessage = 'Ürünler yüklenirken bir hata oluştu.';
        this.dataLoaded = true;
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
    this.toastrService.success("Sepete eklendi.", product.productName);
  }
}
