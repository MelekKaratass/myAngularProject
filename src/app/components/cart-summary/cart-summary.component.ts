import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/cartitem';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.css'
})
export class CartSummaryComponent implements OnInit {
  cartItems: CartItem[] = [];
  private readonly cartService = inject(CartService);

  private readonly toastrService = inject(ToastrService)
  ngOnInit(): void {
    this.getCart();
  }

  getCart() {
    this.cartItems = this.cartService.list();
  }

  removeFromCart(product: Product): void {
    this.cartService.removeFromCart(product);
    this.toastrService.error(product.productName + ' sepetten silindi.', 'Silindi');


  }
}
