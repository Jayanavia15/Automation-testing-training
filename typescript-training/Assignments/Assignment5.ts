console.log("****************Assignment5***************");

// ****************************Logic**********************
// Declare the object for Emp Base sal table
// first build logic for hike table using if else condition.-->throws error, declare variable pay ,rating and bonus
// now I need to implement the same logic for five employees,implement loop.-->displaying using console.log
//Need to be displayed using Map.
// declare the variable for Map.(declared inside throws error)(result should be displayed outside loop, so declare the Map variable outside)

interface empSal {
        eName: string,
        eBaseSal : number,
        eExp : number,
        eRating : number
}

let empSalDetails : empSal[] = [
    {eName : "Allice Johnson" , eBaseSal: 75000 , eExp : 5.1 , eRating : 4.2},
    {eName : "Bob Smith" , eBaseSal: 68000 , eExp : 3.2 , eRating : 3.8},
    {eName : "Carol Davis" , eBaseSal: 82000 , eExp : 7.1 , eRating : 4.5},
    {eName : "David Brown" , eBaseSal: 90000 , eExp : 10.2 , eRating : 2.5},
    {eName : "Eva Green" , eBaseSal: 60000 , eExp : 2.4 , eRating : 3.5}
]

// Map declaration syntax:
let empMapData : Map <string , number> =new Map ();

for(let i=0;i<empSalDetails.length;i++) {

// buffer the index 

let emp = empSalDetails[i];

let variablePay : number = 0;
let bonus: number = 0;
if(!emp) continue; 

// Hike condition

if (emp.eRating >=4.0) {
    variablePay = 15.0;
    bonus = 1500;
} else if (emp.eRating >= 3 && emp.eRating <= 4) {
    variablePay =10.0;
    bonus = 1200;
}
  else if (emp.eRating <3) {
    variablePay = 3.0;
    bonus = 300;
  
}

// Rewards condition
let reward : number = 0;
if (emp.eExp>=5){
    reward = 5000;
}
// Hike  Calculation:

let hike : number = (emp.eBaseSal * variablePay / 100) + bonus + reward;
let hikePercentage : number= ( hike/emp.eBaseSal) * 100;

empMapData.set(emp.eName, hikePercentage);

// console.log(emp.eName + ":" + Math.round(hikePercentage*100)/100);

}

// for (let value of array) {
//     //Statement
// }

for (let [eName,hikePercentage] of empMapData) {
    console.log(eName + ":" +Math.round(hikePercentage*100)/100);
}


