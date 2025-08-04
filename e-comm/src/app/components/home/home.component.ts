import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCardComponent } from "../manage/product-card/product-card.component";
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { RouterLink } from '@angular/router';
import { WishlistCardService } from '../../service/wishlist-card.service';
import { CartsService } from '../../service/carts.service';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent,CarouselModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit{
  
  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    navSpeed: 700,
    navText: ['', ''],
    
    nav: true
  }

  customerService = inject(CustomerService);
  wishListService = inject(WishlistCardService);
  cartService  = inject(CartsService)
  featuredProducts:Product[]=[];
  newProducts:Product[]=[];
  bannerImages :Product []=[]

  ngOnInit(): void {
    this.getFeaturedProducts();
    this.getNewProducts();
    this.wishListService.init();
    this.cartService.init()
  }

  getFeaturedProducts(){
    this.customerService.getFeatureProducts().subscribe((res:any)=>{
      this.featuredProducts = res
      this.bannerImages.push(...res)
    })

  }
  getNewProducts(){
    this.customerService.getNewProducts().subscribe((res:any)=>{
      this.newProducts = res
      this.bannerImages.push(...res)

    })

  }
  
}
