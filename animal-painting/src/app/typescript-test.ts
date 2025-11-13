
// class getArray <T> {

import { FormControl } from "@angular/forms";

// import { Product } from "./models/product";

//      console.log(getArray(<number>(5)));
    
//        console.log(getArray(<string>("hi")));


// }

 
// function getArray<T> ( x : T) : T[] {
//     return [x];
// }

// console.log(getArray<number>(5))
// console.log(getArray<string>('hi'))
// console.log(getArray<Boolean>(true))
// console.log(getArray<boolean>(false))
// console.log(getArray<string>('hello world'))


// class GenericNumber<NumType>{
//     zerovalue : NumType ;
//     add : (x : NumType , y : NumType) => NumType;
// }

// let myGenericNumber = new GenericNumber<NumType>();
// myGenericNumber.zerovalue = 0;
// myGenericNumber.add = function(x,y){
//     return x +y;
// }



// class Datastorage<T> {

//     private  data :T[] = [] ; 


//     addData(iteam : T){

//         this.data.push(iteam); 
//     }

//     getIteams() : T[]{

//         return this.data;

//     }

// }


//   name: string;
// age : number;
//  response : boolean;

//   union : string | number;
// let name1: string = "Hafsa";
// let age: number = 24;
// let response: boolean = true;

// let union: string | number = "Hello";
// union = 25;

// type Product = {
//   name: string;
//   price: number;
//   inStock: boolean;
// }

//  const product1: Product = { name: "Salma", price: 25, inStock: true };
// const product2: Product = { name: "Hafsa", price: 23, inStock: true };

  
  

//  function showProduct(P : Product) : void{
    
//   console.log(`Nom: ${P.name}, Prix: ${P.price}, En stock: ${P.inStock}`);
// }

 
// showProduct(product1);
// showProduct(product2);


// type Product = {

//     name : string;
//     price : number;
//     inStock : boolean;

// }

// const Product : [] = [3] ;

 
//  function ShowProduct(P : Product) : void{
    
//   console.log(P.[].name + P.[].price);
// }

// const products : Product[] = [
//       { name: "T-shirt", price: 100, inStock: true },
//   { name: "Pants", price: 200, inStock: false },
//   { name: "Shoes", price: 300, inStock: true }
// ]


// // const products : Product[] = [
    
// // ]

// function ShowProduct1(p : Product ) : void{

//     console.log(p.name + " - " + p.price + " - " + p.inStock);

// }
// ShowProduct(products[1]);
// ShowProduct(products[2]);


// function calculateTotal ( price : number , quantity : number ) : number{


//   return price + quantity;
// }

// function sayHello(name : string) : void{

//   console.log("hello user" + name)

// }

//  function showUserInfo (name : string , age? : number) :  void{

//      if (age !== undefined)
//      {
//         console.log("this is the name of this user" + name +"age"+ age );
//         console.log(`this is user name {name} this is ur age {age}`)
//      }
//      else 
//      {
//        console.log("this is the name of this user" + name )

//      }


   
//  }

//  function methode (num : number) : number{
//     return num * num;
//  }


//  console.log(calculateTotal(5,3));//  return value 
//  sayHello("hafsa"); // print a name void 
 

 //Union Types
//  let quantity : string | number;

//  quantity: "quantity 123";
//  quantity:123;


//Intersection Types

// type Person = {
//   name : string
// }
// type Employe = {
//   salary : number
// }

// type Staff =  Person & Employe ;

// const user : Staff ={name : "hafsa" , salary : 7000};

// Type Alias

// type ID = string | number ;
// let postid : ID ="devlopper";
// let  salaryId : ID =  310000;

// Literal Types

// let direction : "left" | "right" | "top" | "down";

// direction = "left";  
//direction = "up";  

// Enums 
// enum Direction {
//   Up,
//   Down,
//   Left,
//   Right
// }

// let move: Direction = Direction.Left;


// exercice 

// type user  ={ 
//   role : string ;
//   name : string; 
// }

// let role : "admin" | "user" ;

// type User = {
//   name: string;
//   role: "admin" | "user"; // هنا التعديل
// };
// exercice 

 

// function showRole(u :User) :void{
//  console.log(u.name +" and "+ u.role);
// }

// function showRole1(u :User) :void{
//  if(role === "admin"){
//   console.log("you are  the administrateur " +u.name)
//  }
//   else  {

//      console.log("you are the user " +u.name)

// }
// }


//  let x = 5; // يعني: ضع القيمة 5 داخل المتغير x

//5 == "5"   // ✅ صحيح، لأن القيمة متساوية (حتى لو الأنواع مختلفة)
 //5 === "5"   // ❌ خطأ، لأن أحدهما رقم والآخر نص
 //5 === 5     // ✅ صحيح
//  let a = 5;         // رقم
// let b = "5";       // نص (string)
// let c = 5;         // رقم

// console.log(a == b);   // ?
// console.log(a === b);  // ?
// console.log(a === c);  // ?


// interface Product {
//   name : string;
//   price : number;
//   inStock : boolean;

 
// }
//   const p1 : Product = {name : "ahlam", price : 2333, inStock : true };
//    const p2 : Product = {name : "hafsa", price : 8000, inStock : true };


//   function printProduct(p : Product) : void{

//     console.log("Product"+ name + "- Price:"+ 250 +"MAD" +" - In stock:"+ true)
//   }

//  console.log(printProduct(p1));
//   console.log(printProduct(p2)) ;  



 