// const title=window.document.getElementsByTagName("h1")
// const text=document.getElementsByClassName("text")
// const hi=document.getElementById("hi")

const title=document.querySelectorAll('h1')
const text=document.querySelectorAll('.text')
const hi=document.querySelector('#hi')

//innerText ,innerHTML, innerContent
title[1].innerHTML="<i>My students</i>"

text[0].style.color="red"
text[0].style.backgroundColor="gray"
text[0].innnerHTML="I'm a new text. Hello"
console.log(text[0]);

