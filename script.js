const display = document.getElementById('display');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function clearCalculator() {
  currentInput = '0';
  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
  updateDisplay();
}

function appendNumber(number) {
  if (currentInput === 'Error') {
    clearCalculator();
  }

  if (waitingForSecondValue) {
    currentInput = number;
    waitingForSecondValue = false;
  } else {
    currentInput = currentInput === '0' ? number : currentInput + number;
  }

  updateDisplay();
}

function appendDecimal() {
  if (currentInput === 'Error') {
    clearCalculator();
  }

  if (waitingForSecondValue) {
    currentInput = '0.';
    waitingForSecondValue = false;
    updateDisplay();
    return;
  }

  if (!currentInput.includes('.')) {
    currentInput += '.';
    updateDisplay();
  }
}

function calculate(a, b, action) {
  switch (action) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '/':
      return b === 0 ? 'Error' : a / b;
    default:
      return b;
  }
}

function handleOperator(nextOperator) {
  if (currentInput === 'Error') {
    clearCalculator();
    return;
  }

  const inputValue = Number(currentInput);

  if (firstValue === null) {
    firstValue = inputValue;
  } else if (operator) {
    const result = calculate(firstValue, inputValue, operator);

    currentInput = String(result);
    firstValue = result;
  }

  waitingForSecondValue = true;
  operator = nextOperator;
  updateDisplay();
}

function handleEquals() {
  if (currentInput === 'Error') {
    return;
  }

  if (operator === null || firstValue === null || waitingForSecondValue) {
    return;
  }

  const result = calculate(firstValue, Number(currentInput), operator);
  currentInput = String(result);
  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
  updateDisplay();
}

clearButton.addEventListener('click', clearCalculator);
equalsButton.addEventListener('click', handleEquals);

buttons.forEach((button) => {
  const value = button.dataset.value;

  if (value === undefined) {
    return;
  }

  if (['+', '-', '*', '/'].includes(value)) {
    button.addEventListener('click', () => handleOperator(value));
    return;
  }

  if (value === '.') {
    button.addEventListener('click', appendDecimal);
    return;
  }

  button.addEventListener('click', () => appendNumber(value));
});

updateDisplay();
