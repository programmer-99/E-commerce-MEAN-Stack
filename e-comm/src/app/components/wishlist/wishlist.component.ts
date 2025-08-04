import { Component, inject, OnInit } from '@angular/core';
import { WishlistCardService } from '../../service/wishlist-card.service';
import { ProductCardComponent } from "../manage/product-card/product-card.component";

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ProductCardComponent],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit{
  ngOnInit(): void {
    this.wishListService.init()
  }

  wishListService = inject(WishlistCardService);
  
}
