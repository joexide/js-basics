const title = document.getElementById("Div");
title.textContent = "Changed by JavaScript!"; //Change the text content using js
const button = document.getElementById("Button");
const elements = document.querySelectorAll('h1, button'); //select multiple elements in js
const mod = document.getElementById("Mode");



function onClick() {
    window.alert("Hello");
    title.style.backgroundColor="lightgreen";
    console.log("Well done!");
}

button.addEventListener("click", onClick);

//Change the background color of the elements based on their index
for(let i=0; i<elements.length; i++){
    if((i+1)%2 === 0){
        elements[i].style.backgroundColor='lightblue';
    } else {
        elements[i].style.backgroundColor='orange';
    }
}

const body = document.querySelector('body');
body.classList.add("day"); //default class is day
let mode = "day"; //a variable that store the current mode


mod.addEventListener('click', function(){ //after click, the current function will be runed
    if (mode === "day") {
        body.classList.remove("day");
        body.classList.add("night");
        mode = "night"; //switch to the night class
    } else {
        body.classList.remove("night");
        body.classList.add("day");
        mode = "day";
    } });



