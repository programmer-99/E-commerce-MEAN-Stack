import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  http = inject(HttpClient)
  baseUrl = "http://localhost:3000"
  constructor() { }


  getAllProducts() {
    return this.http.get<Product[]>(environment.apiUrl + "/product")
  }

  addProduct(model:Product) {

    return this.http.post<Product>(environment.apiUrl + "/product", model )
  }
  getProductById(id: any) {

    return this.http.get(environment.apiUrl + "/product/" + id)
  }
  updateProduct(id: any, model: Product) {

    return this.http.put(environment.apiUrl + "/product/" + id, model)
  }
  deleteProduct(id: any) {
    return this.http.delete(environment.apiUrl + "/product/" + id)
  }
}
