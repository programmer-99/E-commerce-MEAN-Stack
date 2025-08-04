import { Component, inject, Input } from '@angular/core';
import { Product } from '../../../models/product';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { WishlistCardService } from '../../../service/wishlist-card.service';
import { CartsService } from '../../../service/carts.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {

  @Input() product!: Product
  wishListService = inject(WishlistCardService);
  cartService =  inject(CartsService)


  addToWishList(product: Product) {
    console.log(product)
    if (this.isInWishList(product)) {
      this.wishListService.removeFromWishList(product._id).subscribe((res: any) => {
        this.wishListService.init()
      })
    } else {
      this.wishListService.addInWishList(product._id).subscribe((res: any) => {
        this.wishListService.init()
      })

    }

  }
  isInWishList(product: Product) {
    let isProductExist = this.wishListService.wishList.find((x: any) => x._id == product._id);
    if (isProductExist) return true;
    else return false;
  }

  isProductInCart(productId:string){
    if(this.cartService.items.find((x)=> x.product._id == productId)){
      return true
    }else{
      return false
    }
  }
  addToCart(product:Product){
    if(!this.isProductInCart(product._id!)){
      this.cartService.addToCart(product._id!, 1).subscribe((res:any)=>{
        this.cartService.init()
      })
    }else{
      this.cartService.removeFromCart(product._id!).subscribe((res:any)=>{
        this.cartService.init()

      })

    }

  }
  
}
