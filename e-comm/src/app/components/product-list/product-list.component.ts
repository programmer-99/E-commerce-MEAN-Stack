import { Component, inject, OnInit } from '@angular/core';
import { CustomerService } from '../../service/customer.service';
import { Product } from '../../models/product';
import { ProductCardComponent } from "../manage/product-card/product-card.component";
import { ActivatedRoute } from '@angular/router';
import {MatSelectModule} from '@angular/material/select';
import { Category } from '../../models/category';
import { Brand } from '../../models/brand';
import {MatFormFieldModule} from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductCardComponent,MatSelectModule,MatFormFieldModule , FormsModule , MatButtonModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit{
 

  customerService = inject(CustomerService);

  searchTerm: string ='';
  sortOrder:number = 1;
  sortBy: string ='';
  categoryId : string='';
  brandId: string = '';
  page : number = 1;
  pageSize: number = 5

  products : Product []=[]
  route = inject(ActivatedRoute);

  categories : Category []=[];
  brands : Brand[]=[]

  ngOnInit(): void {

    this.route.queryParams.subscribe((res:any)=>{
      this.searchTerm = res.search ||'';
      this.categoryId = res.categoryId ||'';

      this.getProduct()
    })
    this.customerService.getCategories().subscribe((res:any)=>{
      this.categories = res

    })
    this.customerService.getBrand().subscribe((res:any)=>{
      this.brands = res

    })
  }

  getProduct(){
    this.customerService.getProducts(this.searchTerm,this.categoryId ,this.page, this.pageSize,this.sortBy, this.sortOrder, this.brandId).subscribe((res:any)=>{
      this.products = res
      if(res.length < this.pageSize){
        this.isNext = false
      }
    })
  }
  orderChange(e:any){
    this.sortBy = 'price';
    this.sortOrder = e;
    this.getProduct()
  }
  isNext =  true
  pageChange(page:any){
    this.page = page;
    this.isNext = true
    this.getProduct()

  }
}
