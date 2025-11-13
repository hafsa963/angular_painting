import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from 'src/app/models/product';
import {MatListModule} from '@angular/material/list';
import {MatSnackBarModule} from '@angular/material/snack-bar';


@Component({
  selector: 'app-cart-view',
  templateUrl: './cart-view.component.html',
  styleUrls: ['./cart-view.component.css']
})
export class CartViewComponent  implements OnInit {

  cartIteams : Product[] = [];

  constructor( private cartservice : CartService){

  }
  ngOnInit(): void {
    
    this.cartservice.getCartIteam().subscribe(data =>{

      let totalPrice = 0;
      this.cartIteams = data;
       totalPrice = this.getAllPrice();
     })
     
  }
 
  getAllPrice() : number{

    let total = 0;
    for(let iteam of this.cartIteams){
      total += iteam.price;

    }
    return total;
  }

clearcart(): void {
  this.cartservice.clearCart().subscribe({
    next: () => {
      console.log('Cart cleared successfully!');
    },
    error: (err) => {
      console.error('Error clearing cart:', err);
    }
  });
}

checkOut(): void{
  this.cartservice.checkOut(this.cartIteams).subscribe( {
    

       next: () => {
      console.log('Cart cleared successfully!');
    },
     
  })
}

}
