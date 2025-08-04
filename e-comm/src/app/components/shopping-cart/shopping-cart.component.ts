import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CartsService } from '../../service/carts.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatRadioModule } from '@angular/material/radio';
import { OrderService } from '../../service/order.service';
import { Order } from '../../models/order';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MatInputModule, MatRadioModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule],
  templateUrl: './shopping-cart.component.html',
  styleUrl: './shopping-cart.component.scss'
})
export class ShoppingCartComponent implements OnInit {

  cartService = inject(CartsService);
  orderService = inject(OrderService)
  addressForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.addressForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address1: [''],
      address2: [''],
      city: [''],
      pinCode: ['']
    });
  }
  ngOnInit(): void {
    this.cartService.init()
  }



  get cartItems() {
    return this.cartService.items
  }
  getSellingPrice(item: any): number {
    return item.product.price - item.product.discount;
  }




  get subtotal(): number {
    return this.cartItems.reduce((sum, item) => {
      return sum + this.getSellingPrice(item) * item.quantity;
    }, 0);
  }

  addToCart(productId: string, quantity: number) {
    this.cartService.addToCart(productId, quantity).subscribe((res: any) => {
      this.cartService.init()
    })
  }

  orderStep: number = 0

  checkOut() {
    this.orderStep = 1
  }

  addAddress() {
    this.orderStep = 2

  }
  paymentType = 'cash';
  completeOrder() {
    let order: Order = {
      items: this.cartItems,
      paymentType: this.paymentType,
      address: this.addressForm.value,
      date: new Date(),
      totalAmount: this.subtotal

    }
    this.orderService.addOrder(order).subscribe((res: any) => {
      alert('Your order is completed');
      this.cartService.init();
      this.orderStep = 0;
    })
    console.log(order)
  }
}
