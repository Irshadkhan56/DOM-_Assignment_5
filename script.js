



// Task 1: Input Live Typing


const buttons = document.getElementById("btn");

buttons.addEventListener("click", function() {
    alert("Button Clicked Successfully");
});

// Task 2: Input Live Typing

const button = document.getElementById("btn1");
const paragraph = document.getElementById("para");

button.addEventListener("click", function () {
    paragraph.innerText = "Text Updated Successfully";
});



// Task 3: Input Live Typing

const bgBtn = document.getElementById("bgBtn");

bgBtn.addEventListener("click", function () {
    document.body.style.backgroundColor = "lightblue";
});


// Task 4: Input Live Typing
const inputField = document.getElementById("inputField");
const displayText = document.getElementById("displayText");

inputField.addEventListener("input", function () {
    displayText.innerText = inputField.value;
});


// Task 5: Mouse Events
const box = document.getElementById("box");

box.addEventListener("mouseenter", function () {
    box.style.backgroundColor = "red";
});

box.addEventListener("mouseleave", function () {
    box.style.backgroundColor = "lightgray";
});


// Task 6: Double Click Event
const doubleBtn = document.getElementById("doubleBtn");

doubleBtn.addEventListener("dblclick", function () {
    alert("Double Click Detected");
});