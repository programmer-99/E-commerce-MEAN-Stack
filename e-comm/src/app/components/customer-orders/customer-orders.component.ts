import { Component, inject, OnInit } from '@angular/core';
import { OrderService } from '../../service/order.service';
import { Order } from '../../models/order';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-customer-orders',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './customer-orders.component.html',
  styleUrl: './customer-orders.component.scss'
})
export class CustomerOrdersComponent implements OnInit{
  ngOnInit(): void {
    this.getOrders()
  }

  orderService = inject(OrderService);

  orders: any[]=[]

  getOrders(){
    this.orderService.getOrders().subscribe((res:any)=>{
      this.orders = res
    })
  }
  getSellingPrice(item: any): number {
    return item.product.price - item.product.discount;
  }
}
