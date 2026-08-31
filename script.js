const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0';
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function inputNumber(num) {
    if (waitingForSecondOperand === true) {
        currentInput = num;
        waitingForSecondOperand = false;
    } else {
        currentInput = currentInput === '0' ? num : currentInput + num;
    }
}

function inputOperator(nextOperator) {
    const inputValue = parseFloat(currentInput);

    if (operator && waitingForSecondOperand) {
        operator = nextOperator;
        return;
    }

    if (firstOperand === null && !isNaN(inputValue)) {
        firstOperand = inputValue;
    } else if (operator) {
        const result = calculate(firstOperand, inputValue, operator);
        currentInput = `${parseFloat(result.toFixed(7))}`;
        firstOperand = parseFloat(currentInput);
    }

    waitingForSecondOperand = true;
    operator = nextOperator;
}

function calculate(first, second, op) {
    if (op === '+') return first + second;
    if (op === '-') return first - second;
    if (op === '×') return first * second;
    if (op === '÷') return second === 0 ? '오류' : first / second;
    return second;
}

function resetCalculator() {
    currentInput = '0';
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const { value } = button.dataset;
        const action = button.dataset.action;

        if (!action && value !== undefined) {
            inputNumber(value);
            updateDisplay();
            return;
        }

        if (action === 'operator') {
            inputOperator(value);
            updateDisplay();
            return;
        }

        if (action === 'calculate') {
            if (operator && firstOperand !== null) {
                const inputValue = parseFloat(currentInput);
                const result = calculate(firstOperand, inputValue, operator);
                currentInput = `${parseFloat(result.toFixed(7))}`;
                firstOperand = null;
                operator = null;
                waitingForSecondOperand = false;
                updateDisplay();
            }
            return;
        }

        if (action === 'clear') {
            resetCalculator();
            updateDisplay();
            return;
        }
    });
});

updateDisplay();