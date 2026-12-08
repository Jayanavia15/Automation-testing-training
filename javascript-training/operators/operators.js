// Operators: these are the special characters which are used to perform different types of operations.


// 1. Arithmetic operators => to perform mathematical operations
// 2. Assignment operators => used to assign a value.
// 3. Comparison operators => to compare different values.
// 4. Logical operators => to combine logic by combining more than one condition
// 5. Ternary operator => used to perform conditional operation (if-then-else conditional statement)


// 1. Arithmetic operators => to perform mathematical operations
console.log("**********Arithmetic operators************")
// +
// -
// *
// /
// %
// ++
// --
console.log(10%3);
let a = 10;
let b = 50;

// a++ -->Post increment ==>post execution of current line, increase by 1;
// ++a -->pre increment ==>increment first and execute the line;


// let c = ++a;
console.log(++a);
console.log(a);
console.log(a++);

console.log(a--);
console.log(a);
console.log(--a);

// 2. Assignment operators => used to assign a value.

let name = "JAYASREE";
console.log(name);

let x = 5;
x+=5;
console.log(x);
x-=5
console.log(x);

x*=5;
console.log(x);

x/=5;
console.log(x);

x%=5
console.log(x);

// 3. Comparison operators => to compare different values.
console.log("*****************Comparision operators**************")
// == (Loose equality check value only)(only data not the data type)
// === (strict quality)
// >
// <
// >=
// <=
// != ==> opposite to loose equality
// !==  ==>opposite to strict equality

let a1 = 10;
let a2 = "10";
let a3  = 10;

console.log(a1==a2);  //true
console.log(a1===a2); //false
console.log(a1===a3); //true
console.log(a1==a3);  //true

console.log(a1!=a2); 
console.log(a1!==a2);

// 4. Logical operators => to combine logic by combining more than one condition
console.log("***************Logical Operators***************");
// && -->Logical AND when all conditions true
// || -->Logical OR when any of the condition is true.
// !  -->Logical NOT -->It will return the opposite value.

let p = 10;
let q = 20;
let r = 60;
console.log(p>q && r>q);
console.log(p>q || q>r);
console.log(!(p>q && q>r));


// 5. Ternary operator => used to perform conditional operation (if-then-else conditional statement)

// Syntax : let output (condition) ? value-if-true : value-if false;

let age = 10;

let result = (`${age}` >= 18) ? "Eligible" : "Not Eligible";
console.log(result);