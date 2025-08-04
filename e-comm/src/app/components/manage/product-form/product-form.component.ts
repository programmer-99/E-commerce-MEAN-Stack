import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../service/product.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatOption, MatSelectModule } from '@angular/material/select';
import { CategoryService } from '../../../service/category.service';
import { BrandService } from '../../../service/brand.service';
import { Product } from '../../../models/product';
import { MatCheckboxModule } from '@angular/material/checkbox';


@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatIconModule, CommonModule, MatSelectModule, MatOption, MatCheckboxModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss'
})
export class ProductFormComponent implements OnInit {


  productService = inject(ProductService)
  categotyService = inject(CategoryService)
  brandService = inject(BrandService)
  router = inject(Router)
  route = inject(ActivatedRoute)

  product = {
    name: '',
  };
  isEdit = false
  id!: any

  allCategories: any[] = []
  allBrands: any[] = []


  formBuilder = inject(FormBuilder);
  productForm = this.formBuilder.group({
    name: ['', [Validators.required, Validators.minLength(5)]],
    description: ['', [Validators.required]],
    shorDescription: ['', [Validators.required]],
    price: [0, [Validators.required]],
    discount: [0],
    images: this.formBuilder.array([]),
    categoryId: [null, [Validators.required]],
    brandId: [null, [Validators.required]],
    isFeatured: [false],
    isNewProduct: [false]
  });

  ngOnInit(): void {

    this.getAllCategories();
    this.getAllBrands()

    this.id = this.route.snapshot.params["id"]
    if (this.id) {
      this.isEdit = true
      this.productService.getProductById(this.id).subscribe((res: any) => {
        this.setFormData(res);
      })

    } else {
      this.addImages();
    }
  }
  setFormData(product: Product) {
    this.productForm.patchValue({
      name: product.name,
      description: product.description,
      shorDescription: product.shorDescription,
      price: product.price,
      discount: product.discount,
      categoryId: product.categoryId,
      brandId: product.brandId,
      isFeatured: !!product.isFeatured,
      isNewProduct: !!product.isNewProduct
    });

    const imagesArray = this.productForm.get('images') as FormArray;
    imagesArray.clear(); // clear any existing controls

    product.images.forEach(imageUrl => {
      imagesArray.push(this.formBuilder.control(imageUrl, Validators.required));
    });
  }

  add() {
    let productFormData = this.productForm.value as any;
    console.log(productFormData)
    this.productService.addProduct(productFormData).subscribe((res: any) => {
      alert("product Added");
      console.log(res)
      debugger
      this.router.navigateByUrl("/admin/products")

    })

  }
  update() {
    let productFormData = this.productForm.value as any
    this.productService.updateProduct(this.id, productFormData).subscribe((res: any) => {
      alert("product Updated")
      this.router.navigateByUrl("/admin/products")
    })

  }
  addImages() {
    this.images.push(this.formBuilder.control(null))
  }
  removeImage(index: number): void {
    this.images.removeAt(index);
  }
  get images() {
    return this.productForm.get('images') as FormArray;
  }


  getAllCategories() {
    this.categotyService.getAllCategories().subscribe((res: any) => {
      this.allCategories = res
    })

  }
  getAllBrands() {
    this.brandService.getAllBrands().subscribe((res: any) => {
      this.allBrands = res
    })

  }
}
