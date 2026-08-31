let display = document.getElementById('display');
let shouldResetDisplay = false;

function appendNumber(number) {
  if (display.value === '0' || shouldResetDisplay) {
    display.value = number;
    shouldResetDisplay = false;
  } else {
    display.value += number;
  }
}

function appendOperator(operator) {
  const lastChar = display.value.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar)) {
    display.value = display.value.slice(0, -1) + operator;
  } else {
    display.value += operator;
  }
  shouldResetDisplay = false;
}

function clearDisplay() {
  display.value = '0';
  shouldResetDisplay = false;
}

function calculate() {
  try {
    const result = Function(`'use strict'; return (${display.value})`)();
    display.value = Number.isFinite(result) ? result : 'Error';
    shouldResetDisplay = true;
  } catch (error) {
    display.value = 'Error';
    shouldResetDisplay = true;
  }
}