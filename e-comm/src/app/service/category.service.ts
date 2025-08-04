import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  http = inject(HttpClient)
  baseUrl = "http://localhost:3000"
  constructor() { }

  getAllCategories(){
    return this.http.get(this.baseUrl+"/category")
  }

  addCategories(name:string){

    return this.http.post(this.baseUrl+"/category",{name:name})
  }
  getCategoryById(id:any){

    return this.http.get(this.baseUrl+"/category/"+id)
  }
  updateCategory(id:any, name: any){

    return this.http.put(this.baseUrl+"/category/"+id , {name:name})
  }
  deleteCategoryById(id:any){
    return this.http.delete(this.baseUrl+"/category/"+id)
  }
}
