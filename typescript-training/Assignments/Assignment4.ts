// Assignment -4 (Conditional Statements & Loops)

// Bank Transactions
// Positive value refers Credit and Negative refers Debit Transaction
// Transactions Amount
// 1 50000
// 2 -2000
// 3 3000
// 4 -15000
// 5 -200
// 6 -300
// 7 4000
// 8 -3000
// First Store all the transactions in any data structure of Your Choice from collections, and by using
// Loops and conditional statements
// 1. Print total number of credit and debit transactions completed
// 2. Print the total amount credited and debited in account
// 3. Print total amount remaining at the end in Bank Account
// 4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
// Transaction with Amount” and also print total number of suspicious transactions


// *******************************Logic*************************************
// Bank transactions =[Array declaration]
// Variabe declaration 
// creditamount
// debitamount
// amount >0 ==>consider it as credited
// amount <0 ==>consider it as debited


console.log("******************************Assignment4*************************");
// Array declaration;
let bankTransactions : number [] = [50000, -2000 , 3000 , -15000 , -200 , -300 , 4000 , -3000];

// Declare the variables to get the total credited amount and debited amount;

let creditedAmount : number = 0; //to get the total credited amount
let debitedAmount  : number = 0; // to get the total debited amount

// Declare the variables to get Print total number of credit and debit count

let creditCount : number = 0;
let debitCount : number = 0;

// Declare the variables to Print total amount remaining at the end in Bank Account

let totalBalance : number = 0;

// Declare the variable to get the suspicious transaction count

let suspiciousTransCount : number = 0;



for (let amount of bankTransactions){

    if (amount > 0){
            creditCount++;
            creditedAmount += amount;

    }else{
        if (amount < 0){
            debitCount++;
            debitedAmount += amount;
      
        }
  
    }

    totalBalance += amount;

    }

console.log ("*********************Bank Transaction Summary*******************");

//  Print total number of credit and debit transactions completed

console.log (`Total no. of credited transactions : ${creditCount}`);

console.log (`Total no. of debited transactions : ${debitCount}`);

// Print the total amount credited and debited in account

console.log (`Total credited amount :${creditedAmount}`);

console.log (`Total credited amount : ${debitedAmount}`);

//  Print total amount remaining at the end in Bank Account

console.log (`Total Balance : ${totalBalance}`);

// Suspicious Transactions.
for (let susAmount of bankTransactions){

if (susAmount >  10000) {

        console.log("************Suspicious Transactions****************");

        console.log(`Suspicious Credit Transaction with the account: ${susAmount}`);

        suspiciousTransCount++;

    }else if (susAmount < -10000){

        console.log(`Suspicious debit Transaction with the account: ${susAmount}`);
        
        suspiciousTransCount++;
          }
}



// Transaction with Amount” and also print total number of suspicious transactions

console.log (`"Total No. of suspicious tranasactions : ${suspiciousTransCount} "`);



