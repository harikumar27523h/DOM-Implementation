// Get elements from HTML

const greeting = document.getElementById("greeting");

const nameInput = document.getElementById("nameInput");

const greetButton = document.getElementById("greetButton");

const redBox = document.getElementById("red");

const blueBox = document.getElementById("blue");

const greenBox = document.getElementById("green");

const yellowBox = document.getElementById("yellow");


// Greet button functionality

greetButton.addEventListener("click", function () {

    const name = nameInput.value;

    if (name.trim() === "") {
        greeting.textContent = "Please enter your name";
        return;
    }

    greeting.textContent = "Hello, " + name;

});


// Red box

redBox.addEventListener("click", function () {

    redBox.style.backgroundColor = "red";

});


// Blue box

blueBox.addEventListener("click", function () {

    blueBox.style.backgroundColor = "blue";

});


// Green box

greenBox.addEventListener("click", function () {

    greenBox.style.backgroundColor = "green";

});


// Yellow box

yellowBox.addEventListener("click", function () {

    yellowBox.style.backgroundColor = "yellow";

});