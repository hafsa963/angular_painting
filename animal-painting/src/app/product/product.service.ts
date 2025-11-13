import { Injectable } from '@angular/core';

import { environment } from 'src/environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiurl = environment.apiUrl +"/product";



  constructor(private http : HttpClient) {}

   getProducts() : Observable<Product[]> {
  
  return  this.http.get<Product[]>(this.apiurl);
   }

//  Create the Components
//   ng g c header
// ng g c product-list
// ng g c product-details
// ng g c add-product
// This means we created 4 pages.

// ✅ STEP 4 — Create the Service
// In terminal:

// bash
// Copier le code
// ng g s product  
   
}
