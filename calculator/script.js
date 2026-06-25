const display = document.querySelector("#display");

let firstNumber = "";
let operator = "";
let shouldResetDisplay = false;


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
  if (b === 0) {
    return "Nice try. Can't divide by 0!";
  }
  return a / b;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);

  switch (operator) {
    case "+":
      return add(a, b);
    case "-":
      return subtract(a, b);
    case "*":
      return multiply(a, b);
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}

function updateDisplay(value) {
  display.textContent = value;
}

function appendNumber(number) {
  if (
    shouldResetDisplay ||
    display.textContent === "Nice try. Can't divide by 0!"
  ) {
    updateDisplay(number);
    shouldResetDisplay = false;
    return;
  }

  if (display.textContent === "0") {
    updateDisplay(number);
  } else {
    updateDisplay(display.textContent + number);
  }
}

function setOperator(newOperator) {
  if (shouldResetDisplay) {
    operator = newOperator;
    return;
  }

  if (operator !== "") {
    evaluate();
  }

  firstNumber = display.textContent;
  operator = newOperator;
  shouldResetDisplay = true;
}

function evaluate() {
  if (operator === "" || shouldResetDisplay) return;

  let secondNumber = display.textContent;

  let result = operate(
    operator,
    firstNumber,
    secondNumber
  );

  if (typeof result === "number") {
    result = Math.round(result * 1000) / 1000;
  }

  updateDisplay(result);

  firstNumber = result;
  operator = "";
  shouldResetDisplay = true;
}

function clearCalculator() {
  firstNumber = "";
  operator = "";
  shouldResetDisplay = false;
  updateDisplay("0");
}


document.querySelectorAll(".digit").forEach(button => {
  button.addEventListener("click", () => {
    appendNumber(button.textContent);
  });
});


document.querySelectorAll(".operator").forEach(button => {
  button.addEventListener("click", () => {
    setOperator(button.textContent);
  });
});


document
  .querySelector("#equals")
  .addEventListener("click", evaluate);


document
  .querySelector(".clear")
  .addEventListener("click", clearCalculator);