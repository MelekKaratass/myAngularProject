import { Component, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Product } from '../../models/product';
import { ProductResponceModel } from '../../models/productResponseModel';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  products: Product[] = [];

  apiUrl = "https://localhost:7054/api/products/getall"



  constructor(private httpClient: HttpClient) { }

  ngOnInit(): void {
    console.log("init calisti")
    this.getProducts();
  }

  getProducts() {
    this.httpClient.get<ProductResponceModel>(this.apiUrl).subscribe((response) => {

      this.products = response.data
    });
  }
}
