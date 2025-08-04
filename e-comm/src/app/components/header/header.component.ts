import { Component, inject, OnInit } from '@angular/core';
import { CategoryService } from '../../service/category.service';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { CustomerService } from '../../service/customer.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule,MatButtonModule,MatIconModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  router = inject(Router)
  customerService = inject(CustomerService)
  authService = inject(AuthService)


  categoryList: any[] = []
  searchTerm!: string
  ngOnInit(): void {
    debugger
    this.customerService.getCategories().subscribe((res: any) => {
      this.categoryList = res
    })
  }

  onSearch(e: any) {
    debugger
    console.log(e.target.value)
    if (e.target.value) {
      this.router.navigateByUrl('products?search=' + e.target.value)
    }
  }

  searchCategory(id:string){
    this.searchTerm =  ''
    this.router.navigateByUrl('/products?categoryId='+id!)

  }
  logout(){
    this.authService.logOut();
    alert('Logout!!')
    this.router.navigateByUrl('/login')
  }
}
