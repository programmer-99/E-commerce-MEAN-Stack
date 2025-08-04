import { Component, inject, OnInit } from '@angular/core';
import { ManageOrdersService } from '../../../service/manage-orders.service';
import { DatePipe } from '@angular/common';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import { Order } from '../../../models/order';


@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [DatePipe,MatButtonToggleModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent implements OnInit{
  ngOnInit(): void {
    this.getOrders()
  }

  manageOrderService = inject(ManageOrdersService)
  orders: any[]=[]

  getOrders(){
    this.manageOrderService.getAdminOrders().subscribe((res:any)=>{
      this.orders = res
    })
  }
  getSellingPrice(item: any): number {
    return item.product.price - item.product.discount;
  }
  statusChnage(button:any , order:Order){

    this.manageOrderService.updateOrderStatus(order._id!, button.value).subscribe((res:any)=>{
      alert("Order status updated!!!")
    })
  }

}
