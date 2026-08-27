class Calculator {
  constructor(prevDisplayEl, currDisplayEl) {
    this.prevDisplayEl = prevDisplayEl;
    this.currDisplayEl = currDisplayEl;
    this.clear();
  }

  clear() {
    this.currOperand = '0';
    this.prevOperand = '';
    this.operation = undefined;
    this.isCalculated = false;
  }

  delete() {
    if (this.isCalculated) {
      this.clear();
      return;
    }
    if (this.currOperand === '0') return;
    this.currOperand = this.currOperand.slice(0, -1);
    if (this.currOperand === '' || this.currOperand === '-') {
      this.currOperand = '0';
    }
  }

  appendNumber(number) {
    if (this.isCalculated) {
      this.currOperand = '';
      this.isCalculated = false;
    }
    if (number === '.' && this.currOperand.includes('.')) return;
    if (this.currOperand === '0' && number !== '.') {
      this.currOperand = number;
    } else {
      this.currOperand += number;
    }
  }

  chooseOperation(operation) {
    if (this.currOperand === '') return;
    if (this.prevOperand !== '') {
      this.compute();
    }
    this.operation = operation;
    this.prevOperand = this.currOperand;
    this.currOperand = '';
    this.isCalculated = false;
  }

  compute() {
    let result;
    const prev = parseFloat(this.prevOperand);
    const curr = parseFloat(this.currOperand);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (this.operation) {
      case '+':
        result = prev + curr;
        break;
      case '-':
        result = prev - curr;
        break;
      case '×':
        result = prev * curr;
        break;
      case '÷':
        if (curr === 0) {
          alert('0으로 나눌 수 없습니다.');
          this.clear();
          return;
        }
        result = prev / curr;
        break;
      default:
        return;
    }

    // 소수점 부동소수점 오차 보정
    this.currOperand = Math.round(result * 1e10) / 1e10 + '';
    this.operation = undefined;
    this.prevOperand = '';
    this.isCalculated = true;
  }

  updateDisplay() {
    this.currDisplayEl.innerText = this.currOperand || '0';
    if (this.operation != null) {
      this.prevDisplayEl.innerText = `${this.prevOperand} ${this.operation}`;
    } else {
      this.prevDisplayEl.innerText = '';
    }
  }
}

// 요소 선택 및 이벤트 바인딩
const prevDisplayEl = document.getElementById('prevDisplay');
const currDisplayEl = document.getElementById('currDisplay');
const calculator = new Calculator(prevDisplayEl, currDisplayEl);

document.querySelectorAll('[data-number]').forEach(button => {
  button.addEventListener('click', () => {
    calculator.appendNumber(button.dataset.number);
    calculator.updateDisplay();
  });
});

document.querySelectorAll('[data-operator]').forEach(button => {
  button.addEventListener('click', () => {
    calculator.chooseOperation(button.dataset.operator);
    calculator.updateDisplay();
  });
});

document.querySelector('[data-action="calculate"]').addEventListener('click', () => {
  calculator.compute();
  calculator.updateDisplay();
});

document.querySelector('[data-action="clear"]').addEventListener('click', () => {
  calculator.clear();
  calculator.updateDisplay();
});

document.querySelector('[data-action="delete"]').addEventListener('click', () => {
  calculator.delete();
  calculator.updateDisplay();
});

// 키보드 입력 지원
window.addEventListener('keydown', (e) => {
  if ((e.key >= '0' && e.key <= '9') || e.key === '.') {
    calculator.appendNumber(e.key);
  } else if (e.key === '+') {
    calculator.chooseOperation('+');
  } else if (e.key === '-') {
    calculator.chooseOperation('-');
  } else if (e.key === '*') {
    calculator.chooseOperation('×');
  } else if (e.key === '/') {
    e.preventDefault();
    calculator.chooseOperation('÷');
  } else if (e.key === 'Enter' || e.key === '=') {
    e.preventDefault();
    calculator.compute();
  } else if (e.key === 'Backspace') {
    calculator.delete();
  } else if (e.key === 'Escape') {
    calculator.clear();
  }
  calculator.updateDisplay();
});