let currentInput = "0";
let shouldResetDisplay = false;

const display = document.getElementById("display");

function updateDisplay() {
  display.innerText = currentInput;
}

function appendNumber(number) {
  if (currentInput === "0" || shouldResetDisplay) {
    currentInput = number;
    shouldResetDisplay = false;
  } else {
    currentInput += number;
  }
  updateDisplay();
}

function appendOperator(operator) {
  const lastChar = currentInput.slice(-1);

  if (["+", "-", "*", "/"].includes(lastChar)) {
    currentInput = currentInput.slice(0, -1) + operator;
  } else {
    currentInput += operator;
  }
  shouldResetDisplay = false;
  updateDisplay();
}

function clearDisplay() {
  currentInput = "0";
  shouldResetDisplay = false;
  updateDisplay();
}

function calculate() {
  try {
    const sanitizedInput = currentInput.replace(/[^0-9+\-*/.]/g, "");
    
    // Function 생성자를 통한 안전한 사칙연산 계산
    const result = new Function(`return ${sanitizedInput}`)();

    if (!isFinite(result)) {
      currentInput = "오류";
    } else {
      currentInput = String(Number(result.toFixed(8))); // 부동소수점 오차 보정
    }
    shouldResetDisplay = true;
  } catch (error) {
    currentInput = "오류";
    shouldResetDisplay = true;
  }
  updateDisplay();
}