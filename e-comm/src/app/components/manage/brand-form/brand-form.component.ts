import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { BrandService } from '../../../service/brand.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-brand-form',
  standalone: true,
  imports: [FormsModule, MatInputModule,MatButtonModule],
  templateUrl: './brand-form.component.html',
  styleUrl: './brand-form.component.scss'
})
export class BrandFormComponent {

  brandService = inject(BrandService)
  router= inject(Router)
  route =  inject(ActivatedRoute)

  brand = {
    name: ''
  };
  isEdit= false
  id!:any
  ngOnInit(): void {
   this.id = this.route.snapshot.params['id']
   if(this.id){
    this.isEdit= true
    this.brandService.getBrandById(this.id).subscribe((res:any)=>{
      this.brand.name=res.name

    })

   }
  }
  add(){
    console.log( this.brand.name)
    this.brandService.addBrand(this.brand.name).subscribe((res:any)=>{
      alert("category added");
      this.router.navigateByUrl('/admin/brands')
      
    })
  }
  update(){
    this.brandService.updateBrand(this.id, this.brand.name).subscribe((res:any)=>{
      alert("update successfully");
      this.router.navigateByUrl('/admin/brands')
    })
  }
}
