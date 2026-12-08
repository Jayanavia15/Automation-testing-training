/*Assignment-3 (Conditional Statements)
A bank evaluates loan applicants based on the following criteria:
1. Credit Score:
o If the credit score is above 750, the loan is automatically approved.
o If the credit score is between 650 and 750, additional checks are performed.
o If the credit score is below 650, the loan is denied.
2. Income:
o For credit scores between 650 and 750, the customer’s income must be at least $50,000
for the loan to be considered.

3. Employment Status:
o If the customer’s income is at least 50,000, the system checks whether the customer is
employed.
o If the customer is unemployed, the loan is denied.
4. Debt-to-Income Ratio:
o If the customer is employed, the system checks the debt-to-income (DTI) ratio.
o If the DTI ratio is less than 40%, the loan is approved.
o If the DTI ratio is 40% or greater, the loan is denied.

Create common function and then based on below details, print whether user is eligible to get the loan
or not
customerName = "John Doe";
creditScore = 720;
income = 55000.0;
isEmployed = true;
debtToIncomeRatio = 35.0;*/

// ******************Logic*******************************
// let customerName = "John Doe";
// let creditScore = 720;
// let income = 55000.0;
// let isEmployed = true;
// let debtToIncomeRatio = 35.0;

// if credit score >=750
// "loan is automatically approved)
// else
// if credit score <=750 & credit score>=650
// additional checks performed
// 	    if customerincome>=50,000
// 		   else if isEmployed ==true
// 			     if DTI ratio<=40
// 			    loan is approved
// 			    else
// 			    loan is denied
// 		    else 
// 		    loan is denied
// 	    else
// 	    loan is denied
// else credit score<=650
// loan is denied.

// *************************************Assignment3*************************************
console.log("************************Assignment3***********************");
// let customerName : string = "John Doe";
// let creditScore : number = 720;
// let income : number = 55000.0;
// let isEmployed : boolean = true;
// let debtToIncomeRatio : number = 35.0;

function loanEligibilityCheck (customerName : string, creditScore : number, income : number, isEmployed : boolean ,debtToIncomeRatio : number ) : void
{
if (creditScore>= 750) {
    console.log(`${customerName} Loan is automatically approved"`);
}
else
    if (creditScore <= 750 && creditScore >=650) {
        // console.log("Additional checks required");
        if(income >= 50000) {
            if(isEmployed === true) {
                if(debtToIncomeRatio <=40) {

                    console.log(`"${customerName} loan is approved"`);
                }
                else {
                    console.log(`"${customerName} Loan is denied"`);     
                }
            }else {
                console.log(`"${customerName} Loan is denied"`);
            }
        }else{
        console.log(`"${customerName} Loan is denied"`);
        }
     } else {
        console.log(`"${customerName} Loan is denied"`);
    }

}


loanEligibilityCheck("John Doe", 720 , 55000, true ,35);
