// // boolean -true and false

// let isStudent=confirm("Are u student?")
// console.log(isStudent);

// // if..else

// if(isStudent){
//     console.log("Welcome Student!");
// } else {
//     console.log("Sorry, this page is only for the students.");
// }

// let age=prompt("How old are you?")
// if(age>=18){
//     console.log("You are allowed to register");
// } else {
//     console.log("Sorry, you're age is below 18");
// }


// let color = prompt("What is the color of traffic light?")
// if(color=='green'){
//     console.log("You can go");

// } else if (color=='yellow'){
//     console.log("Please, prepare");

// } else if (color=='red'){
//     console.log("Please, wait");
    
// } else {
//     console.log("Sorry, traffic light doesn't have this color");
// }



let num1 = prompt("Enter your number") //number
let num2 = prompt("Enter your second number") //string

if(num1>num2){
    console.log(num1, 'is bigger than', num2);

} else if(num1<num2){
    console.log(num2, 'is bigger than', num1);

} else if(num1===num2){
    console.log("numbers are equal");

} else {
    console.log("error");
}