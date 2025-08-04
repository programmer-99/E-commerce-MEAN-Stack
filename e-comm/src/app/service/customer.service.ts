import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';
import { Category } from '../models/category';
import { Brand } from '../models/brand';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  http = inject(HttpClient)
  constructor() { }

  getNewProducts() {
    return this.http.get<Product[]>(environment.apiUrl + '/customer/new-products');

  }
  getFeatureProducts() {
    return this.http.get<Product[]>(environment.apiUrl + '/customer/featured-products');

  }
  getCategories() {
    return this.http.get<Category[]>(environment.apiUrl + '/customer/categories');

  }
  getBrand() {
    return this.http.get<Brand[]>(environment.apiUrl + '/customer/brands')
  }
  getProducts(searchTerm: string, categoryId: string, page: number, pageSize: number, sortBy: string, sortOrder: number, brandId: string) {
    return this.http.get<Product>(environment.apiUrl + `/customer/products?searchTerm=${searchTerm}&categoryId=${categoryId}&page=${page}&pageSize=${pageSize}&sortBy=${sortBy}&sortOrder=${sortOrder}&brandId=${brandId}`)

  }
  getProductById(id:string) {
    return this.http.get<Product>(environment.apiUrl + '/customer/product/' + id)
  }

}
