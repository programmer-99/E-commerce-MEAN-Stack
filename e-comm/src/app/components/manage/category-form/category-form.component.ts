import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { CategoryService } from '../../../service/category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [FormsModule, MatInputModule,MatButtonModule],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss'
})
export class CategoryFormComponent implements OnInit{
  
  categoryservice = inject(CategoryService)
  router= inject(Router)
  route =  inject(ActivatedRoute)
  category = {
    name: ''
  };
  isEdit= false
  id!:any
  ngOnInit(): void {
   this.id = this.route.snapshot.params['id']
   if(this.id){
    this.isEdit= true
    this.categoryservice.getCategoryById(this.id).subscribe((res:any)=>{
      this.category.name=res.name

    })

   }
  }
  add(){
    console.log( this.category.name)
    this.categoryservice.addCategories(this.category.name).subscribe((res:any)=>{
      alert("category added");
      this.router.navigateByUrl('/admin/categories')
      
    })
  }
  update(){
    this.categoryservice.updateCategory(this.id, this.category.name).subscribe((res:any)=>{
      alert("update successfully");
      this.router.navigateByUrl('/admin/categories')
    })
  }
}
