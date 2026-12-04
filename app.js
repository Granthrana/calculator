// Four explicit calculator functions.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero. Enter a non-zero second number.');
  }
  return a / b;
}

const firstInput = document.getElementById('a');
const secondInput = document.getElementById('b');
const operations = document.getElementById('operations');
const resultElement = document.getElementById('result');

function showMessage(message, isError = false) {
  resultElement.textContent = message;
  resultElement.classList.toggle('error', isError);
}

operations.addEventListener('click', (event) => {
  const operation = event.target.dataset.op;
  if (!operation) return;

  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  // Check empty fields before converting them to numbers.
  if (firstValue === '' || secondValue === '') {
    showMessage('Please enter both numbers before choosing an operation.', true);
    return;
  }

  const a = Number(firstValue);
  const b = Number(secondValue);

  // Reject values that do not convert to finite numbers.
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    showMessage('Please enter valid numeric values in both fields.', true);
    return;
  }

  try {
    let answer;

    switch (operation) {
      case '+':
        answer = add(a, b);
        break;
      case '-':
        answer = subtract(a, b);
        break;
      case '*':
        answer = multiply(a, b);
        break;
      case '/':
        answer = divide(a, b);
        break;
      default:
        showMessage('Please choose a valid operation.', true);
        return;
    }

    showMessage(`Result: ${answer}`);
  } catch (error) {
    showMessage(error.message, true);
  }
});
