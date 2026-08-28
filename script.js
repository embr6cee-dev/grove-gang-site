console.log("Hello STRANGER!");

let name = "GROVE GANG";

console.log(name);

name = "STRANGER";

console.log(name);

name = "bye!"

console.log(name);

let players = 3;

console.log(players);

players = 10;

console.log(players);

if (players > 5) {
    console.log("Many!");
} else {
    console.log("Few!");
}

if (players === 10) {
    console.log("GROVE GANG IS FULL")
} else {
    console.log("We need more players!")
}

if (players >= 10) {
    console.log("FULL!");
} else if (players >= 5) {
    console.log("Almost full!");
} else {
    console.log("Not enough players!");
}

let online = true;

if (players >= 10 && online === true) {
    console.log("GROVE GANG IS READY!");
}

let admin = false;
let moderator = true;

if (admin === true || moderator === true) {
    console.log("You have access!");
}

function groveGang() {
    console.log("GROVE GANG THERE YO");
}

groveGang();

function welcome(name) {
    console.log("Welcome " + name);
}

welcome("STRANGER");
welcome("GROVE GANG");

function multiply(a, b) {
    return a * b;
}

let result = multiply(5,4);

console.log(result);