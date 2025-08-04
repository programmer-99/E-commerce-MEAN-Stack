import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerService } from '../../service/customer.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models/product';
import { ProductCardComponent } from "../manage/product-card/product-card.component";
import { WishlistCardService } from '../../service/wishlist-card.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CartsService } from '../../service/carts.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ProductCardComponent, MatButtonModule, MatIconModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {


  customerService = inject(CustomerService);
  cartService =  inject(CartsService)

  route = inject(ActivatedRoute);
  product!: Product;
  mainImage!: string
  similarProducts: Product[] = [];
  ngOnInit(): void {
    // const id= this.route.snapshot.params['id']

    this.route.params.subscribe((x: any) => {
      this.getProductDetail(x.id)
    })
  }
  getProductDetail(id: string) {
    this.customerService.getProductById(id).subscribe((res: any) => {
      this.product = res
      console.log(this.product)
      this.mainImage = this.product.images[0];

      this.customerService.getProducts('', this.product.categoryId, 1, 4, '', -1, '').subscribe((res: any) => {
        this.similarProducts = res
      })

    })
  }
  changeImage(img: string) {
    this.mainImage = img

  }


  wishListService = inject(WishlistCardService)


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
