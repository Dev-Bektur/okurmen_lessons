let userAge=prompt("How old are u?")
let userExperience=prompt("What is your work experience?")
let userName=prompt("What's your name?")
const userJob=prompt("What is your job?")

let msg="This is "+userName+" He is "+userAge+" years old and he is a "+userJob //ES5
let msg2=`This is ${userName} He is ${userAge} and he has experience in ${userExperience} years` //ES6

console.log(msg)
console.log(msg2);
;
