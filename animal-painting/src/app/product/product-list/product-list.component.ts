import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { OnInit } from '@angular/core';
import { Product } from 'src/app/models/product';
import {MatListModule} from '@angular/material/list';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { CartService } from 'src/app/cart/cart.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import {FormsModule} from '@angular/forms';
import { MatFormFieldControl } from '@angular/material/form-field';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent  implements OnInit{

   products : Product[] = [];
    filterProducts : Product[] = [];

   constructor(private productservice : ProductService , private cartservice : CartService , private snackbar : MatSnackBar)
   
   {

   }

   ngOnInit() : void{
     
     this.productservice.getProducts().subscribe( data =>{
       console.log('Products received:', data);
        this.products = data;
        
        this.filterProducts = data;
     })
   }

   addProduct(product : Product) : void{

    this.cartservice.addToCart(product).subscribe({
        next: () => {
      this.snackbar.open("this add successfulu passed" ,'Undo', {
  duration: 3000
});
    },
    });
     
   }

   applyFilter(event : Event) : void{

   let searchIteam = (event.target as HTMLInputElement).value;
   searchIteam = searchIteam.toLowerCase();

   this.filterProducts = this.products.filter(product => product.name.toLowerCase().includes(searchIteam)
  );

   }

   //sort function 




}
