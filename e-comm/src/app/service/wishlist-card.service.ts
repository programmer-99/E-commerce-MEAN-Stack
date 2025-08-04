import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../models/product';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class WishlistCardService {

  http = inject(HttpClient);
  wishList: Product[]=[]
  constructor() { }

  init(){
   return this.getWishList().subscribe((res:any)=>{
      this.wishList = res

    })
  }
  getWishList(){
    return this.http.get<Product[]>(environment.apiUrl +'/customer/wishlists' )
  }
  addInWishList(productId:any){
    return this.http.post<Product[]>(environment.apiUrl +'/customer/wishlists/'+productId ,{})
  }
  removeFromWishList(productId:any){
    return this.http.delete<Product[]>(environment.apiUrl +'/customer/wishlists/'+ productId )
  }
}
