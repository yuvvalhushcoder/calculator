let addElm = document.getElementById("add");
let subElm = document.getElementById("sub");
let mulElm = document.getElementById("mul");
let divElm = document.getElementById("div");

let i1 = document.getElementById("inputOne");
let i2 = document.getElementById("inputTwo");

let calculate = document.getElementById("calculate");
let output = document.getElementById("output");

let select = "";
addElm.addEventListener("click", function () {
    select = "+";
    addElm.style.backgroundColor = "lightblue"; 
});

subElm.addEventListener("click", function () {
    select = "-";
    subElm.style.backgroundColor = "lightblue";
});
mulElm.addEventListener("click", function () {
    select = "*";
    mulElm.style.backgroundColor = "lightblue";
});
divElm.addEventListener("click", function () {
    select = "/";
    divElm.style.backgroundColor = "lightblue";
});
calculate.addEventListener("click", function () {

    let num1 = Number(i1.value);
    let num2 = Number(i2.value);
    let result;

    switch (select) {

        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                output.textContent = "Cannot divide by zero";
                return;
            }
            result = num1 / num2;
            break;

        default:
            output.textContent = "Please select an operator";
            return;
    }

    output.textContent = result;
});