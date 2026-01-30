
const display = document.getElementById('display');
let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetDisplay = false;

function updateDisplay() {
  display.textContent = currentInput;
}

function appendToDisplay(value) {
  if (shouldResetDisplay) {
    currentInput = '';
    shouldResetDisplay = false;
  }

  if (value === '.' && currentInput.includes('.')) return;

  if (currentInput === '0' && value !== '.') {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function appendOperator(op) {
  if (currentInput === '') return;

  if (previousInput !== '' && operator !== null && !shouldResetDisplay) {
    calculate();
  }

  operator = op;
  previousInput = currentInput;
  shouldResetDisplay = true;
}

function calculate() {
  if (operator === null || previousInput === '' || currentInput === '') return;

  let result;
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);

  switch(operator) {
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
        result = 'Error';
      } else {
        result = prev / curr;
      }
      break;
    default:
      return;
  }

  currentInput = result.toString().length > 12 
    ? Number(result).toExponential(6) 
    : result.toString();

  operator = null;
  previousInput = '';
  shouldResetDisplay = true;
  updateDisplay();
}

function clearDisplay() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetDisplay = false;
  updateDisplay();
}

function deleteLast() {
  if (shouldResetDisplay) return;
  if (currentInput.length <= 1) {
    currentInput = '0';
  } else {
    currentInput = currentInput.slice(0, -1);
  }
  updateDisplay();
}

// Optional: Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') appendToDisplay(e.key);
  if (e.key === '.') appendToDisplay('.');
  if (e.key === '+') appendOperator('+');
  if (e.key === '-') appendOperator('-');
  if (e.key === '*' || e.key === 'x') appendOperator('×');
  if (e.key === '/') appendOperator('÷');
  if (e.key === 'Enter' || e.key === '=') calculate();
  if (e.key === 'Backspace') deleteLast();
  if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') clearDisplay();
});
