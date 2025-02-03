import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  constructor(private http: HttpClient) { }

  getAllProducts(): Observable<any[]> {
    return this.http.get<any[]>(environment.baseUrl + 'products');
  }
  getAllCategories() {
    return this.http.get<any[]>(environment.baseUrl + 'products/categories');
  }

  getProductsByCategory(keyword: String) {
    return this.http.get<any[]>(environment.baseUrl + 'products/category/' + keyword);
  }

  getProductDetails(id: any){
    return this.http.get(environment.baseUrl + 'products/' +id);
  }
}

