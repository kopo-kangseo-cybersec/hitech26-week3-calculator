let display = document.getElementById('display');
let shouldResetDisplay = false;

function appendNumber(number) {
  // 결과 출력 직후 새로운 숫자를 누르면 리셋
  if (shouldResetDisplay) {
    if (number === '.') {
      display.value = '0.';
    } else {
      display.value = number;
    }
    shouldResetDisplay = false;
    return;
  }

  // 화면이 '0'일 때
  if (display.value === '0') {
    if (number === '.') {
      display.value = '0.'; // '0'일 때 '.'을 누르면 '0.' 유지
    } else {
      display.value = number; // 다른 숫자를 누르면 0을 대체
    }
    return;
  }

  // 연산자 뒤에 바로 '.'을 입력하는 경우 (예: '5+' 다음 '.') -> '5+0.'으로 변경
  const lastChar = display.value.slice(-1);
  if (['+', '-', '*', '/'].includes(lastChar) && number === '.') {
    display.value += '0.';
    return;
  }

  // 소수점 중복 입력 방지 (현재 연산 중인 마지막 숫자 단위 기준)
  if (number === '.') {
    const parts = display.value.split(/[\+\-\*\/]/);
    const currentNumber = parts[parts.length - 1];
    if (currentNumber.includes('.')) return;
  }

  display.value += number;
}

function appendOperator(operator) {
  const lastChar = display.value.slice(-1);

  // 연산자 중복 및 교체 처리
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
    let result = eval(display.value);

    // 부동소수점 오차 보정 (예: 0.1 + 0.2 = 0.30000000000000004 방지)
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