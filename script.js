const display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
  display.value = currentInput;
}

function appendNumber(number) {
  if (currentInput === '0' || shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendOperator(operator) {
  const lastChar = currentInput.slice(-1);
  
  if (['+', '-', '×', '÷'].includes(lastChar)) {
    currentInput = currentInput.slice(0, -1) + operator;
  } else {
    currentInput += ' ' + operator + ' ';
  }
  shouldResetDisplay = false;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  shouldResetDisplay = false;
  updateDisplay();
}

function calculate() {
  try {
    let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/');
    let result = eval(expression);

    if (!isFinite(result)) {
      currentInput = '오류';
    } else {
      currentInput = String(Number(result.toFixed(8)));
    }
  } catch (error) {
    currentInput = '오류';
  }
  
  shouldResetDisplay = true;
  updateDisplay();
}