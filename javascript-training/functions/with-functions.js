// Test Case 1: verify the home page.
console.log("****************TEST CASE 1: VERIFY THE HOME PAGE****************");

launchBrowserAndLogin("Chrome","www.onnicotine.com","Jaya","Pa$$w0rd");
console.log("Verify the home page is displayed or not");

logoutAndCloseBrowser();


// Test Case 2: verify the account balance
console.log("****************TEST CASE 2: VERIFY THE ACCOUNT BALANCE****************");

launchBrowserAndLogin("Chrome","www.onnicotine.com","Jaya","Pa$$w0rd");
console.log("Navigate to the account balance page");
console.log("Verify the account balance is displayed as " + getaccountBalance());
logoutAndCloseBrowser();


// Test Case 3: verify the account statement
console.log("****************TEST CASE 3: VERIFY THE ACCOUNT STATEMENT****************");

console.log("Launch the Firefox Browser");
console.log("Enter the URL: https://www.icici.com/");
console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
console.log("Click on the login button");
console.log("Verify the home page is displayed");


console.log("Navigate to the account statement page");
console.log("Verify the account statement is displayed with the following details:");

console.log("Logout from the application");
console.log("Close the browser");



// steps to create functions.
// 1.Identify the duplicate code and seperate the same from the actual program.
// 2.copy the duplicate code and add it inside the block.
// 3.Update unique name along with keyword function for every block.



function launchBrowserAndLogin(browser,url,username,password)
{
console.log(`Launch the ${browser} Browser`);
console.log(`Enter the URL: ${url}`);
console.log(`Enter the username as ${username} and password as ${password}`);
console.log("Click on the login button");
console.log("Verify the home page is displayed or not");
}

function logoutAndCloseBrowser()
{
    console.log("Logout from the application");
    console.log("Close the browser");
}

function getaccountBalance()
{
    console.log("Navigate to the account balance page");
    let accountBalance = 10000;//local variable
    return accountBalance;
}