class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    // 초기화 기능 (C)
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = null;
    }

    // 숫자 추가
    appendNumber(number) {
        if (number === '0' && this.currentOperand === '0') return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand += number;
        }
    }

    // 연산자 선택 (+, -, ×, ÷)
    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }

    // 실제 연산 수행 (=)
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('0으로 나눌 수 없습니다.');
                    this.clear();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation.toString();
        this.operation = null;
        this.previousOperand = '';
    }

    // 화면 업데이트
    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand;
        if (this.operation != null) {
            this.previousOperandElement.innerText = `${this.previousOperand} ${this.operation}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }
}

// DOM 요소 선택
const previousOperandElement = document.getElementById('previous-operand');
const currentOperandElement = document.getElementById('current-operand');
const buttons = document.querySelectorAll('.btn');

const calculator = new Calculator(previousOperandElement, currentOperandElement);

// 버튼 이벤트 리스너 등록
buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.classList.contains('number')) {
            calculator.appendNumber(button.dataset.number);
            calculator.updateDisplay();
        }

        if (button.classList.contains('operator')) {
            calculator.chooseOperation(button.dataset.operator);
            calculator.updateDisplay();
        }

        if (button.dataset.action === 'equals') {
            calculator.compute();
            calculator.updateDisplay();
        }

        if (button.dataset.action === 'clear') {
            calculator.clear();
            calculator.updateDisplay();
        }
    });
});