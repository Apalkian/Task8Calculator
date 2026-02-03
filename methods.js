let firstValue = null;
let operator = null;
let waitingForSecondValue = false;

function updateDisplay(value) {
  const display = document.querySelector('.calculator__output');
  display.textContent = value;
}

function handleNumber(keyValue) {
  const display = document.querySelector('.calculator__output');
  const displayValue = display.textContent;

  if (waitingForSecondValue) {
    updateDisplay(keyValue);
    waitingForSecondValue = false;
  } else {
    updateDisplay(displayValue === '0' ? keyValue : displayValue + keyValue);
  }
}

function handleDecimal() {
  const display = document.querySelector('.calculator__output');
  const displayValue = display.textContent;
  
  if (!displayValue.includes('.')) {
    updateDisplay(displayValue + '.');
  }
}

function handleClear() {
  updateDisplay('0');
  firstValue = null;
  operator = null;
  waitingForSecondValue = false;
}

function handleOperator(keyValue) {
  const display = document.querySelector('.calculator__output');
  firstValue = parseFloat(display.textContent);
  operator = keyValue;
  waitingForSecondValue = true;
}

function handleEqual() {
  const display = document.querySelector('.calculator__output');
  const displayValue = parseFloat(display.textContent);

  if (operator && firstValue !== null) {
    updateDisplay(calculate(firstValue, operator, displayValue));
    firstValue = null;
    operator = null;
  }
}

function calculate(a, operator, b) {
  switch (operator) {
    case '+':
      return a + b;
    case '-':
      return a - b;
    case '*':
      return a * b;
    case '÷':
      return b === 0 ? 'Error' : a / b;
    default:
      return b;
  }
}

// Event listener for all calculator keys
const keys = document.querySelector('.calculator__keys');
keys.addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;

  const key = e.target;
  const keyValue = key.textContent;

  // Handle number keys
  if (!isNaN(keyValue)) {
    handleNumber(keyValue);
  }

  // Handle decimal
  if (keyValue === '.') {
    handleDecimal();
  }

  // Handle AC
  if (keyValue === 'AC') {
    handleClear();
  }

  // Handle operators (+, -, *, ÷)
  if (key.classList.contains('calculator__key--operator')) {
    handleOperator(keyValue);
  }

  // Handle equals
  if (keyValue === '=') {
    handleEqual();
  }
});
