import { Component, inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { Brand } from '../../../models/brand';
import { BrandService } from '../../../service/brand.service';
import { ProductService } from '../../../service/product.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatTableModule, MatSortModule, MatPaginatorModule,MatButtonModule,RouterLink],
  templateUrl: './product.component.html',
  styleUrl: './product.component.scss'
})
export class ProductComponent {
  displayedColumns: string[] = ['id', 'name','description', 'shorDescription','price','discount','action'];
  dataSource: MatTableDataSource<any>;


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


  productService = inject(ProductService)
  constructor() {
    
    this.dataSource = new MatTableDataSource([] as any);
  }
  ngOnInit(): void {
    this.getAllProducts()
  }

  allCategories : any []=[]
 
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  getAllProducts(){
    this.productService.getAllProducts().subscribe((res:any)=>{
      this.dataSource.data = res

    })
  }
  deleteProduct(id:any){
    this.productService.deleteProduct(id).subscribe((res:any)=>{
      alert("Product Deleted");
      this.getAllProducts()
    })

  }
}
