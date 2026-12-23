import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ListResponseModel } from '../models/listResponseModel';
import { Category } from '../models/category';
import { ResponseModel } from '../models/responseModel';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  apiUrl = 'https://localhost:7054/api/categories/';

  constructor(private httpClient: HttpClient) { }

  getCategories(): Observable<ListResponseModel<Category>> {
    return this.httpClient.get<ListResponseModel<Category>>(this.apiUrl + 'getall');
  }

  addCategory(category: Omit<Category, 'categoryId'>): Observable<HttpResponse<ResponseModel>> {
    return this.httpClient.post<ResponseModel>(this.apiUrl + 'add', category, {
      observe: 'response'
    });
  }

  deleteCategory(category: Category): Observable<HttpResponse<ResponseModel>> {
    return this.httpClient.post<ResponseModel>(this.apiUrl + 'delete', category, {
      observe: 'response'
    });
  }
}
