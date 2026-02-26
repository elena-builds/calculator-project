const display = document.querySelector("#display");
const numberButtons = document.querySelectorAll(".numberBtn");
const operatorButtons = document.querySelectorAll(".operatorBtn");
const equalButton = document.querySelector(".equalBtn");
const clearButton = document.querySelector(".clearBtn");

display.textContent = "0";
let currentOperator = null;
let first = null;
let second = null;
let waitingForSecond = false;
let justCalculated = false;

numberButtons.forEach((numberButton) => {
  numberButton.addEventListener("click", () => {
    if (justCalculated) {
      display.textContent = "0";
      justCalculated = false;
    }

    if (waitingForSecond) {
      display.textContent = "0";
      waitingForSecond = false;
    }

    const value = numberButton.textContent;

    if (value === "." && display.textContent.includes(".")) {
      return;
    }
    if (display.textContent === "0") {
      if (value === ".") {
        display.textContent += numberButton.textContent;
      } else display.textContent = numberButton.textContent;
    } else {
      display.textContent += numberButton.textContent;
    }

    if (currentOperator !== null) {
      second = display.textContent;
    }
  });
});

operatorButtons.forEach((operatorButton) => {
  operatorButton.addEventListener("click", () => {
    if (justCalculated) {
      justCalculated = false;
    }
    currentOperator = operatorButton.textContent;
    first = display.textContent;
    waitingForSecond = true;
  });
});

clearButton.addEventListener("click", () => {
  display.textContent = "0";
  currentOperator = null;
  first = null;
  second = null;
  waitingForSecond = false;
  justCalculated = false;
});

equalButton.addEventListener("click", () => {
  if (first == null || currentOperator == null || second == null) {
    return;
  }

  const a = Number(first);
  const b = Number(second);
  let result;
  if (currentOperator === "+") {
    result = a + b;
  } else if (currentOperator === "-") {
    result = a - b;
  } else if (currentOperator === "×") {
    result = a * b;
  } else if (currentOperator === "÷") {
    if (b === 0) {
      result = "ERROR";
    } else {
      result = a / b;
    }
  }
  first = String(result);
  second = null;
  currentOperator = null;
  waitingForSecond = false;
  justCalculated = true;
  display.textContent = result;
});
