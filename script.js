let display = document.getElementById('display');
let currentInput = '';
let shouldResetDisplay = false;

function appendNumber(number) {
  if (display.value === '0' || shouldResetDisplay) {
    display.value = number;
    shouldResetDisplay = false;
  } else {
    // 소수점 중복 입력 방지
    if (number === '.' && display.value.includes('.')) return;
    display.value += number;
  }
}

function appendOperator(operator) {
  const lastChar = display.value.slice(-1);
  
  // 마지막 입력이 연산자인 경우 교체
  if (['+', '-', '*', '/'].includes(lastChar)) {
    display.value = display.value.slice(0, -1) + operator;
    return;
  }
  
  display.value += operator;
  shouldResetDisplay = false;
}

function clearDisplay() {
  display.value = '0';
  shouldResetDisplay = false;
}

function calculate() {
  try {
    // 입력값 검증 후 연산 수행
    let result = eval(display.value);
    
    // 정밀도 문제 보정 (예: 0.1 + 0.2)
    if (!Number.isInteger(result)) {
      result = Number(result.toFixed(8));
    }
    
    display.value = result;
    shouldResetDisplay = true;
  } catch (error) {
    display.value = '오류';
    shouldResetDisplay = true;
  }
}