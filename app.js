// data types in Java Script

//Primative data types - sodda ,oddiy ma'lumot turlari
//Primative data types - 1 o'zgaruvchi , 1 qiymat'

// 1. string - yozuv
let fName = 'sayyora'
let userAge = 15; //number
console.log(typeof userAge);

console.log('salom, ' + fName + ', ' + 'sen ' +  userAge + ' yoshdasan.' );
console.log(`Salom, ${fName}, sen ${userAge} yoshdasan.`);

// 2. number - son
   let num = 1_000_000
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);

// 3.boolean ha/yo'q
let bool = false
let bool2 = true

// 4.null {bo'shliq}
let empty = null
console.log(null == null); //false b                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    

// 5.underfined - qiymat berilmagan o'zgaruvchi
let userName;
console.log(userName);

// 6.bigInit - katta sonlar
let example_one = 9007199254740991n + 1n;
let example_two = 9007199254740991n + 2n;
console.log(example_one == example_two);

// 7.symbol - shriftlash, unique 
let sym1 = Symbol("id");
let sym2 = Symbol("id");
console.log (sym1 == sym2);

let user = {
   name:"sayyora",
   [Symbol("age")] : 15

}


// Nonprimitave data types - murakkab ma'lumot turlari
// Nonprimitave -  1 o'zgaruvchi , 1  NECHA qiymat/
//1.Object - Array,Function

// Object
let userInfo = {
   name:"Sayyora",
   age :15,
   lname:"Buranova",
   email:"buranovasayyora7@gmail.com",
   phoneNumber:"+998 123 45 67",
   birthDate:"25-05-2012",
   isStudent:true ,
   address:"Urgancch,Uzbekistan" ,
   nationality:"uzbek",
   languages:"uzbek,english",
   lavel: null,
}
// key - value pairs
console.table(userInfo);

// array
let languages = ["uzbek,english"]


// function
function sayHello(userName) {
   console.log(`Hello, ${userName}!`);
   
}
sayHello("Jasmina")

// node app.js
