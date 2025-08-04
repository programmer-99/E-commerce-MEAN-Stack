import { CartItem } from "./cart";

export interface Order{
    _id?:any,
    date: Date,
    items: CartItem[],
    paymentType: String,
    address: any,
    status?:String,
    totalAmount : number
} 