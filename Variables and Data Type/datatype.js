//Data Types
//Primitive Data Types: Number, String, Boolean, Null, Undefined, Symbol, BigInt

let age = 21;
let firstName = "Charu Shrestha";
isStudent = true;
income = null;
hobby = undefined;
id = Symbol("12345");
bigNumber = 1234567890123456789012345678901234567890n;

//typeof is used to check the data type of a variable
console.log(typeof age);      //number
console.log(typeof firstName); //string
console.log(typeof isStudent); //boolean
console.log(typeof income);    //object (this is a known quirk in JavaScript)
console.log(typeof hobby);     //undefined
console.log(typeof id);        //symbol
console.log(typeof bigNumber); //bigint

//Non-Primitive Data Types: Object, Array, Function
let person = { name: "Charu", age: 21 }; //Object
let numbers = [1, 2, 3, 4, 5]; //Array
function greet() {               //Function
    console.log("Hello, World!");
}   
console.log(typeof person); //object
console.log(typeof numbers); //object
console.log(typeof greet);   //function
greet(); //Calling the function to see its output
console.log(person); //{ name: 'Charu', age: 21 }
person.age = 21 + 1;
console.log(person); //{ name: 'Charu', age: 22}
