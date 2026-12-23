import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { ListResponseModel } from '../models/listResponseModel';
import { ResponseModel } from '../models/responseModel';


@Injectable({
  providedIn: 'root'
})


export class ProductService {
  apiUrl = "https://localhost:7054/api/"
  constructor(private httpClient: HttpClient) { }

  getProducts():

    Observable<ListResponseModel<Product>> {
    let newPath = this.apiUrl + "products/getall";
    return this.httpClient.get<ListResponseModel<Product>>(newPath);
  }
  getProductsByCategory(categoriId: number): Observable<ListResponseModel<Product>> {
    let newPath = this.apiUrl + "products/getbycategory?categoryId=" + categoriId;
    return this.httpClient.get<ListResponseModel<Product>>(newPath);
  }

  addProduct(product: Omit<Product, 'productId'>): Observable<HttpResponse<ResponseModel>> {
    return this.httpClient.post<ResponseModel>(this.apiUrl + 'products/add', product, {
      observe: 'response'
    });
  }

  deleteProduct(product: Product): Observable<HttpResponse<ResponseModel>> {
    return this.httpClient.post<ResponseModel>(this.apiUrl + 'products/delete', product, {
      observe: 'response'
    });
  }

}