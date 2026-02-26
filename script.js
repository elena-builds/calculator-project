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

function add(a, b) {
  return a + b;
}
function subtract(a, b) {
  return a - b;
}
function multiply(a, b) {
  return a * b;
}
function divide(a, b) {
  if (b === 0) return "ERROR";
  else return a / b;
}
function operate(operator, a, b) {
  if (operator === "+") return add(a, b);
  if (operator === "-") return subtract(a, b);
  if (operator === "×") return multiply(a, b);
  if (operator === "÷") return divide(a, b);
  return null;
}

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

    const nextOperator = operatorButton.textContent;

    if (currentOperator !== null && second !== null) {
      const a = Number(first);
      const b = Number(second);
      const result = operate(currentOperator, a, b);

      if (result === "ERROR") {
        display.textContent = "ERROR";
        currentOperator = null;
        first = null;
        second = null;
        waitingForSecond = false;
        justCalculated = true;
        return;
      }

      display.textContent = result;
      first = String(result);
      second = null;
    }

    currentOperator = nextOperator;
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
  let result = operate(currentOperator, a, b);

  if (result === "ERROR") {
    display.textContent = "ERROR";
    currentOperator = null;
    first = null;
    second = null;
    waitingForSecond = false;
    justCalculated = true;
    return;
  }

  first = String(result);
  second = null;
  currentOperator = null;
  waitingForSecond = false;
  justCalculated = true;
  display.textContent = result;
});
