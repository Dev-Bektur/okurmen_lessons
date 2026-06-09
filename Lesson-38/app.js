
let userAge=20 //number
let userExperience=2 //string
let userName="John"
const userJob="waiter" //string

let msg="This is "+userName+" He is "+userAge+" years old and he is a "+userJob //ES5
let msg2=`This is ${userName} He is ${userAge} and he has experience in ${userExperience} years` //ES6
console.log(msg2);

let total=userAge+userExperience
console.log("Total: ", total);

console.log(userAge, userJob);
console.log(msg);


