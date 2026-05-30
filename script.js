// var date = new Date(); //Current
// var userInput = new Date(prompt("Enter your Date of Birth (yyyy mm dd) ")); // user input
// var difference = date - userInput
// document.write("Current Date : " + date + "<br/>");
// var milliSeconds = Math.floor((difference/(1000)));
// document.write("MilliSeconds : " + milliSeconds + "<br/>");
// var seconds = Math.floor((difference/(1000*60)));
// document.write("Seconds : " + seconds + "<br/>");
// var minutes = Math.floor((difference/(1000*60*60)));
// document.write("Hours : " + minutes + "<br/>");
// var days = Math.floor((difference/(1000*60*60*24)));
// document.write("Days : " + days + "<br/>");
// var month = Math.floor((difference/(1000*60*60*24*30)));
// document.write("Months : " + month + "<br/>");
// var years = Math.floor((difference/(1000*60*60*24*30*12)));
// document.write("Years : " + years);



/* --------------------------------------------------- */


// var date = new Date(prompt("Enter User date of birth"));
// var systemDate = new Date();
// var age = systemDate.getFullYear() - date.getFullYear();
// var month = systemDate.getMonth() - date.getMonth();
// if (month < 0 || (month === 0 && systemDate.getDate() - date.getDate())) {
//   age--;
// }
// document.write(
//   "your age is : " +
//     age +
//     " Month " +
//     month +
//     " days left : " +
//     (systemDate.getDate() - date.getDate()),
// );


/* -------------------------------------------------------- */

// var newDate = new Date();
// newDate.setFullYear(2011);
// console.log(newDate)



/* ---------------------------------------------------------- */

// var newDate = new Date();
// var userInput = +prompt("Enter a Year");
// if(userInput.length<4 || userInput.length>4){
//     alert("Must Enter 4 Numbers");
// }
// newDate.setFullYear(userInput);
// document.write(newDate);


/* --------------------------------------------------------- */

// FUNCTIONS IN JS

// Function : Reuse Code
//Loop : Repeat
//Function : Block of Code 

// Types of Function 
// 1) Predefined : User Call : alert
// 2) User Defined : user define , user call


// Suntex

// ES5

// function functionname(){

// }


// ES5 => Function 
// Call when User Want
// const functname = (){
// 
// }

/*------------------------------------------------------------------ */

// EXAMPLE

function userCall(){
    console.log("Test Call")
}

