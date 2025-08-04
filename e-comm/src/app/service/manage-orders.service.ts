import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Order } from '../models/order';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ManageOrdersService {

  http = inject(HttpClient)
  constructor() { }


  getAdminOrders() {
    return this.http.get<Order[]>(environment.apiUrl + '/orders')
  }

  updateOrderStatus(id:string , status: string){
    return this.http.post(environment.apiUrl +'/orders/'+ id, {status:status})
  }
}
