const display = document.getElementById('display');
let firstOperand = null;
let operator = null;
let waitingForSecond = false;

function appendNumber(num) {
  if (waitingForSecond) {
    display.value = '';
    waitingForSecond = false;
  }
  display.value += num;
}

function setOperator(op) {
  if (operator && !waitingForSecond) {
    evaluate();
  }
  firstOperand = parseFloat(display.value);
  operator = op;
  waitingForSecond = true;
}

function clearAll() {
  display.value = '';
  firstOperand = null;
  operator = null;
  waitingForSecond = false;
}

function evaluate() {
  if (operator === null || waitingForSecond) return;
  const secondOperand = parseFloat(display.value);
  let result;
  switch (operator) {
    case '+':
      result = firstOperand + secondOperand;
      break;
    case '-':
      result = firstOperand - secondOperand;
      break;
    case '*':
      result = firstOperand * secondOperand;
      break;
    case '/':
      result = secondOperand !== 0 ? firstOperand / secondOperand : 'Error';
      break;
    default:
      return;
  }
  display.value = result;
  firstOperand = result;
  operator = null;
  waitingForSecond = true;
}

// Event listeners
document.querySelectorAll('.num').forEach(btn => {
  btn.addEventListener('click', () => appendNumber(btn.dataset.num));
});

document.querySelectorAll('.op').forEach(btn => {
  const op = btn.dataset.op;
  btn.addEventListener('click', () => {
    if (op === 'AC') {
      clearAll();
    } else {
      setOperator(op);
    }
  });
});

document.getElementById('equals').addEventListener('click', evaluate);
