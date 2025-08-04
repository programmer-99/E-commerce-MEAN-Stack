import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Brand } from '../models/brand';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BrandService {

  http = inject(HttpClient)
  baseUrl = "http://localhost:3000"
  constructor() { }

  getAllBrands(){
    return this.http.get<Brand[]>(environment.apiUrl+"/brand")
  }

  addBrand(name:string){

    return this.http.post<Brand>(environment.apiUrl+"/brand",{name:name})
  }
  getBrandById(id:any){

    return this.http.get(environment.apiUrl+"/brand/"+id)
  }
  updateBrand(id:any, name: any){

    return this.http.put(environment.apiUrl+"/brand/"+id , {name:name})
  }
  deleteBrand(id:any){
    return this.http.delete(environment.apiUrl+"/brand/"+id)
  }
}
