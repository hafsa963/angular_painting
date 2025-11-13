import { Injectable } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

 private apiUrl = environment.apiUrl + "/cart";

  private apicheckoutUrl = environment.apiUrl + "/checkout";
  constructor(private http : HttpClient) { }


  // getcart() : Observable : <cart[]>{

  //  this.http.get<cart[]>.subscribe( => data{

  //   return this.cart= data

  //  })

  // }


  addToCart(product : Product) : Observable<Product>{

    return this.http.post<Product>(this.apiUrl,product);

  }

  getCartIteam() : Observable<Product[]>{

    return this.http.get<Product[]>(this.apiUrl);

  }

  clearCart() : Observable <void>{ 
     return this.http.delete<void>(this.apiUrl);
  }


  checkOut(products : Product[]) : Observable <void>{

     return this.http.post<void>(this.apicheckoutUrl,products);
  }

}
