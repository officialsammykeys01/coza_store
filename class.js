// Algorithm - set of instructions that helps us to solve a problem or achieve an expected outcome
// Algorithm process
// 1. input (usually from users)
// Note that input (from users) can be:
/**
 * submit relevant information for registeration through html input - username, email, password etc
 * clicks a button to submit a form
 * 
 */
// 2. Algorithm: the set of instruction to the computer can be: 
// // A good case - Register a User
// a. check to confirm if user submitted all data (username, email, password etc)
// b. validate email - to make sure user submitted a correct email
// c. check to confirm user submitted a strong password
// d. proceed to encrypt the password
// e. save the user data to database

// Another good case - Ecommerce - User is trying to order a product
// a. search for the product - instruction to the computer can be check to confirm user submit search input, then filter products based on the submitted input
// b. add to cart - optional
// c. click to order - here user fill all necessary delivery details
// d. choose payment option
// e. proceed to make paymnet
// f. add product to inventory if payment is successful
// g. list product for delivery
// h. send a message to user saying - product has been listed for delivery

// Note: if any of the above check fails (e.g username input/field is empty), return error message "username is required" to the user.

// 3. Output - we can return a successful message to user - data saved successfully.

// Note: input + algorithm = output.


// What makes up the concept of the instruction (Algorithm) - syntax-wise
// 1. Variable - this is used to store relevant information to make it reusable.
// Variables are used to associate a name (variable name) with a value, which can change during the algorithm .
// good example - associate a variable name "user_name" to a value (username input submitted by the user).
// In other words, a variable is a storage location for a single type of data, which can be used to store a value and used to retrieve a value.

// Variable has two LifeCycle
// 1. Declaration - this the cycle where the variable is defined and made known to JavaScript - this makes it possible to reuse the variable
// Note: a variable can be declared or made known to JavaScript by using some specified keywords - var, let, and const
// var - means the value associated to this variable name can be updated
// let - this is the latest (ES6) version for defining variable - means the value associated to this variable name can be updated
// const - this means the value associated to this variable name cannot be changed/updated. meaning its constant.

// Note: that during Variable Declaration, only a variable name is defined or declared using any of the provided/recognized keywords (let, var, and const) mentioned above 
//
//
// sample syntax of variable declaration - let useremail;
// - let - is the specialized keyword
// - useremail - this is the variable name
// 
// 2. Initialization - This is the cycle where a value is finally associated to the variable name declared or defined.
// useremail.input can be "kehinde@gmail.com";
// useremail = useremail.input 

// - useremail - this is the variable name
// username.input - is the associated value

// Variable reuqirements - best practice to creating a proper variable
// A variable must be defined or declared the specified keywords.
// A Variable must be declared and initialized
// A Variable must have a unique name - meaning two declared variables cannot have the same name
// 

// Data Types - or value that can be submitted by users, and can be used in the algorithm process
// - string - any character wrapped in a quote ("", '', ``) - 'oyedepokehinde2016@gmail.com'
// - boolean - its just a TRUE or FALSE data type
// - number - 1,2,3,4,5,6.
// - null - empty - maybe when user didnt submi any data
// - undefined - if a variable name is not defined


// 3 Simples Programming Structures
// Note: to put it simple - ways alogirthm process set of instructions
// Below are the types of Processing:
    // 1. Sequential Processing
    // 2. Selection Processing
    // 3. Iterative Processing

// Sequential Processing - here the computer execute all set of instructions (block of code) in sequence (one after the other).
// Selection Processing - here the computer only execute set of instruction (or block of code) that meets a specific condition. 
// A good example would be - check to confirm if user submitted email
// IF TRUE - proceed to verify/validate the email - to make sure user submitted the right email
// IF FALSE - return an error message that says - email is required

// Note: Selection Processing - is a conditional processing

// Iterative Processing - here the computer execute set of instructions repeatedly or multiple times.
// for example - print from one (1) to hundred (100)
// another example - fetch and print out all users data saved to the database