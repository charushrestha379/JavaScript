age = 21;
console.log(age);
new_age = age + 1;
console.log(new_age);
full_name = "Charu Shrestha";
Artist_name = "Sufjan Stevens";
console.log(full_name+"'s favourite artist is "+Artist_name);
x = null; 
y = undefined;
//make sure that variable names are meaningful and descriptive
console.log(y);
console.log(x);
isFollow = false;
console.log(isFollow);
/*
fullName, Camel Case
first_name, Snake Case
FirstName, Pascal Case
full-name, Kebab Case
 */
//variable keywords
//var, let, const
//Var: variable can be redeclare and updated. A global scope variable;
var city = "kathmandu";
var city = "pokhara";
console.log(city);

//Let: variable cannot be re-declared but can be update. A block scope variable;
let name = "Charu";
let ages = 21;
let name = "Shrestha"; //error because re-declaration is not allowed
ages = 22; // can be updated
let isStudent = true;
console.log(name);
console.log(ages);

//Const: variable cannot be re-declared nor update. A block scope variable.
const artist = "Sufjan Stevens";
const album = "Carrie & Lowell";
const pi = 3.14;
artist = "Matt Maltese"; //error because update is not allowed
const album = "Goodbye & Good Riddance"; //error because re-declaration is not allowed
console.log(artist);
console.log(album);