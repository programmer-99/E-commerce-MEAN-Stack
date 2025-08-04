import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';
import { CartItem } from '../models/cart';

@Injectable({
  providedIn: 'root'
})
export class CartsService {

  http = inject(HttpClient)
  constructor() { }

  items:CartItem[]=[]
  init(){
    this.getCartItems().subscribe((res:any)=>{
      this.items = res
    })
  }

  getCartItems() {
    return this.http.get<CartItem[]>(environment.apiUrl + '/customer/carts')
  }
  addToCart(productId: string, quantity: number) {
    return this.http.post(environment.apiUrl + '/customer/carts/' + productId, { quantity: quantity })
  }
  removeFromCart(productId: string) {
    return this.http.delete(environment.apiUrl + '/customer/carts/' + productId)
  }
}
