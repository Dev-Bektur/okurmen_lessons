// && ||

//  const cash=confirm("Are you paying cash?")
//  const total=5000
//  const cashAmount=1000

// //  (true && true)=true
// //  (true && false)=false
// //  (true || true)=true
// //  (true || false)=true
// //  (false || false)=false

//  if(cash || cashAmount>total){
//      console.log("Thanks, you paid cash");
//  } else {
//      console.log("Sorry, it is not enough amount");
//  }


// const color=prompt("What is the color?")
// if(color==='green' || color==='Green' || color==='GREEN'){
//     console.log("Go");

// } else if( color==='red' || color==='Red'){
//     console.log("Stop");

// } else {
//     console.log(`Sorry, traffic light doesn't have ${color} color`);
// }

const login=prompt("Enter your login")
const password=prompt("ENTER your password")

if(login==='admin@test.com' || password==='qwerty'){
    console.log("Welcomr to the page");
} else {
    console.log("Sorry, your information is not correct");
}