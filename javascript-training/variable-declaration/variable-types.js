//Variable: A variable is a name of a location where we are going to store the data.

//In Javascript, we have two types of variables.

//1. Local Variable => The variable declared inside the block.{}.which can be accessed only inside the block.
//2. Global Variable => The variable declared outside the block =>which can be access anywhere (inside & outside).

let empname = "Jaya";  //Global

{
    let empage = 35;  //local
    
   //Access the variable inside the block 
    // console.log(empage);
    // console.log(empname); 
    }


//Access the variable outside the block 
   
console.log(empname); 
console.log(empage);
