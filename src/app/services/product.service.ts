import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductResponceModel } from '../models/productResponseModel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})


export class ProductService {
  apiUrl = "https://localhost:7054/api/products/getall"
  constructor(private httpClient: HttpClient) { }

  getProducts(): Observable<ProductResponceModel> {
    return this.httpClient.get<ProductResponceModel>(this.apiUrl);
  }

}