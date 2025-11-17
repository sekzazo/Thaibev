import { inject, Injectable } from '@angular/core';
import { Authen } from '../type/authen';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  http = inject(HttpClient);

  constructor() { }

  getProducts() {
    return this.http.get<any[]>(`${environment.apiBaseUrl}/product`);
  }

  addProduct(product: any) {
    return this.http.post(`${environment.apiBaseUrl}/product`, product);
  }

  deleteProduct(productId: number) {
    return this.http.delete(`${environment.apiBaseUrl}/product/${productId}`);
  }

}
