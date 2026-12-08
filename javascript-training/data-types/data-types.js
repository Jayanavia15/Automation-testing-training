// Syntax to store the data in Javascript;

//  Synatx : Declare Variablename = Data;

// Based on nature of the data types we can divide the data types into two different categories

// 1. Primitive datatypes.(Immutable datatypes -- we can't change the original value)
// 2. Non-Primitive datatypes.(Mutable datatypes) --Original value can be changed.



// Immutable datatypes
let a = 10;
a+10;
console.log(a);

// Mutable datatypes
let empData =
{
    "firstName" : "Jaya",
    "lastName" : "Sree"
}
empData.empId = 1001;
console.log(empData);



/******************************************************
************Primitive Data Types**********************
*****************************************************/

// Number: which includes with decimals and without decimals.
// Numbers must be stored without quotations.

let num1 = 10;
let num2 = 10.5; //decimal number.
console.log(num1,num2);
console.log(typeof(num1),typeof(num2));


// String: data type that stores collection of characters or text values.
// string vales must be stores in quotations(single or double)

let str1 = "Jaya";
let str2 = 'Sree'
console.log(str1+str2);

let sent1 = "That's my";
let sent2 = "book";
console.log(sent1+ sent2);

// Backticks will be used to store the dynamic string.

let firstName = "Jayasree";
let lastName = "Athuluri";

console.log(`My name is "${firstName} ${lastName}"`);
console.log(`'My name is "${firstName} ${lastName}"'`);

// **************Boolean Data Types ***************************
// Boolean: which will return a value true or false.
let result = 10>5;
console.log(result);
console.log(typeof(result));



// *******************Undefined********************
// Undefined: `Undefined` is a variable declared but doesn't assigned any value yet.
let empAge;
console.log(empAge);
console.log(typeof empage);

// *******************null****************************
// null: varible will be declared with null value;
let eBonus = 10000;
console.log(eBonus);
eBonus = null;
console.log(eBonus);


// symbol : symbol can help us to maintain unique hidden identifier inside the object.
// console.log(************datatypesymbol***************);

let Nicotine = Symbol();
let brandInfo =
{
    "brandType" : "Copenhagen",
    "flavor"    : "Wintergreen",
    "Proprice"  : 4.49,
    [Nicotine]  : "yes"

}

console.log(brandInfo);


/************************************************
 * *******************Non-Primitive datatypes****
 **************************************************/

// object: An object is used to store multiple related details about a single item in the form of key-value pairs.
// An object can hold different datatypes together in one place.

// before object
let employeeName = "Jayasree";
let employeeId = 10001;
let employeeVisaStatus = false;

// after object
let EmployeeData =
{
    "id" : 10001,
   "name" : "Jayasree",
    "visa" : false
}
console.log(EmployeeData);
console.log(EmployeeData.id, EmployeeData.name);
console.log(EmployeeData["id"]);
console.log(EmployeeData["id"]["name"]);


//***********************Array**************
// Array: Array data types can represent collection of values together allows duplicates.
// always index will start with "0"
// It uses Push(),POP(),Splice(),length(),includes(),arr.length=0

// before array

let fruit1 = "Apple";
let fruit2 = "Banana";

let price1 = 100;
let price2 = 200;

// After array
let fruits = ["Apple", "Banana", "Cherry"];
let prices = [100, 200, 300];
let fruitsnPrices = ["Apple", 100, "Banana", 200, "Cherry" ,300];
console.log(fruitsnPrices);
console.log(fruitsnPrices[2]);

// 2d array: array within the array
// let Array2d = "******************2d Array***************"
console.log("***************array***************");
let fnp = [["apple", 100],["banana", 200],["cherry", 300]];
console.log(fnp[0][1]);
console.log(fnp[1][1]);
fnp.push("Orange");
console.log(fnp);
fnp.pop("Orange" | 2);
console.log(fnp);
fnp.pop("cherry" | 0);
console.log(fnp);
fnp.splice(0,0);
console.log(fnp);



// Objects inside an array
let products = [
    {
        id1 : 1,
        "pname1" : "Mobile",
        "charged" : "yes"
    },

    {
        id2 : 2,
        "pname2" : "Laptop",
        "charged" : "yes"
    }
];
console.log(products);
console.log(products[0]);
console.log(products[1]);

// (products[0].charged = "yes") ? "battery is charged" : "Charging is not there";

if (products[0].charged === "yes") {
    console.log("Battery is charged");
} else {
    console.log("Charging is not there");
}

if (products[1].charged === "No") {
    console.log("Battery is not charged")
} else {
    console.log("Battery is full")
}


let result1 = products[0].charged = "yes" ? "battery is charged" : "Charging is not there";
console.log(result1);



// ES6 Datatypes(Set, Map, Date)

// Set ==> it represents a collection of unique values.
// Map ==> Map represents a collection of key value pairs.
// Date ==> Date represents a specific point of time.

// Set ==> it represents a collection of unique values.
// Set allows add(),delete(),has(), clear()
let empIds = new Set();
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

let empMapData = new Map();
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