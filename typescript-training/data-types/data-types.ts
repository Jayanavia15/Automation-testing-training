// syntax to store data:

// Declaration variable : Datatype = Data;

// 1.Primitive Datatypes.
// 2.Non-primitive Data types.

/******************************************************
************Primitive Data Types**********************
*****************************************************/

// Number: which includes with decimals and without decimals.
// Numbers must be stored without quotations.

let num1 : number = 10;
let num2 : number = 10.5; //decimal number.
console.log(num1,num2);
console.log(typeof(num1),typeof(num2));


// String: data type that stores collection of characters or text values.
// string vales must be stores in quotations(single or double)

let str1 : string = "Jaya";
let str2 : string  = 'Sree'
console.log(str1+str2);

let sent1 : string = "That's my";
let sent2 : string  = "book";
console.log(sent1+ sent2);

// Backticks will be used to store the dynamic string.

let firstName : string = "Jayasree";
let lastName : string  = "Athuluri";

console.log(`My name is "${firstName} ${lastName}"`);
console.log(`'My name is "${firstName} ${lastName}"'`);


// **************Boolean Data Types ***************************
// Boolean: which will return a value true or false.
let result : boolean = 10>5;
console.log(result);
console.log(typeof(result));

// *******************Undefined********************
// Undefined: `Undefined` is a variable declared but doesn't assigned any value yet.
let empAge : undefined;
console.log(empAge);
console.log(typeof(empAge));

// *******************null****************************
// null: varible will be declared with null value;
let eBonus : null = null;
console.log(eBonus);

// Union(|) : represents more than one variable within the same variable.


let address : string | number | boolean ;

address = "hyderbad";
address = 500090;
address = true;


// any: any represents that any data type is allowed. we are removing the type safety from typescript.
let empAddress : any;
empAddress = "hyderabad";
empAddress = 500090;
empAddress = true;


/************************************************
 * *******************Non-Primitive datatypes****
 **************************************************/

// object: An object is used to store multiple related details about a single item in the form of key-value pairs.
// An object can hold different datatypes together in one place.

// interface --template to clearly specify what are all the keys and values to store within the object 
//  and data types of each and every value

interface employeeInfo {
    "id" : number,
   "name" : string,
    "visa" : boolean
    "address" : {
        "city" : string,
        "state" : string,
        "zip" : number
    }
}

let employeeData: employeeInfo =
{
    "id" : 10001,
   "name" : "Jayasree",
    "visa" : false,
       "address" : {
        "city" : "hyd",
        "state" : "Telangana",
        "zip" : 500090
       }
}
console.log(employeeData.id);
console.log(employeeData.id, employeeData.name);
console.log(employeeData.address.city);
console.log(employeeData["address"]["city"]);

//***********************Array**************
// Array: Array data types can represent collection of values together allows duplicates.
// always index will start with "0"
// It uses Push(),POP(),Splice(),length(),includes(),arr.length=0

// // before array

// let fruit1 = "Apple";
// let fruit2 = "Banana";

// let price1 = 100;
// let price2 = 200;

// After array
let fruits : string []= ["Apple", "Banana", "Cherry"];
let prices : number [] = [100, 200, 300];
let fruitsnPrices : (string | number)[] = ["Apple", 100, "Banana", 200, "Cherry" ,300];
console.log(fruitsnPrices);
console.log(fruitsnPrices[2]);

// ES6 Datatypes(Set, Map, Date)

// Set ==> it represents a collection of unique values.
// Map ==> Map represents a collection of key value pairs.
// Date ==> Date represents a specific point of time.

// Set ==> it represents a collection of unique values.
// Set allows add(),delete(),has(), clear()
let empIds : Set<number> = new Set();
empIds.add(1001);
empIds.add(1002);
empIds.add(1001);
console.log(empIds);
empIds.add(1005);
empIds.add(1007);
empIds.delete(1001);
console.log(empIds);
console.log(empIds.has(1005));
empIds.clear();
console.log(empIds);

// Map ==> Map represents a collection of key value pairs.

let empMapData : Map<string,number |string |number|boolean> = new Map();
empMapData.set("id" , 1234);
empMapData.set("empName" , "Jayasree");
empMapData.set("visa" , "false");
console.log(empMapData);

// Date ==> Date represents a specific point of time.
let currentDate = new Date();
console.log(currentDate);

// Get current Date
let todaysdate = currentDate.getDate();
console.log(todaysdate);


// Get current month
let currentmonth = currentDate.getMonth() + 1;
console.log(currentmonth);

// Get current year
let currentyear = currentDate.getFullYear();
console.log(currentyear);

// Get current Hour
let currentHour = currentDate.getHours();
console.log(currentHour);

// Get current minutes
let currentMin= currentDate.getMinutes();
console.log(currentMin);

// Get current seconds
let currentSec= currentDate.getSeconds();
console.log(currentSec);