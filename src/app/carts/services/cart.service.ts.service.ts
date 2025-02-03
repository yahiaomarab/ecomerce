import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class CartServiceTsService {
  constructor(private http: HttpClient) {}
  createNewCart(model: any) {
   return this.http.post(environment.baseUrl + 'carts', model);
  }
}
