const display = document.getElementById('display');
const historyDiv = document.getElementById('history');

function playSound() {
  const audio = new Audio('https://www.soundjay.com/button/sounds/button-16.mp3');
  audio.play();
}

function appendValue(val) {
  display.value += val;
}

function appendFunc(func) {
  display.value += func;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function percentage() {
  try {
    display.value = eval(display.value) / 100;
  } catch {
    display.value = 'Error';
  }
}

function balanceBrackets(expr) {
  let open = (expr.match(/\(/g) || []).length;
  let close = (expr.match(/\)/g) || []).length;
  return expr + ')'.repeat(open - close);
}

function calculate() {
  try {
    let balanced = balanceBrackets(display.value);
    let result = eval(balanced);
    historyDiv.innerHTML += display.value + ' = ' + result + "<br>";
    display.value = result;
  } catch {
    display.value = 'Error';
  }
}

function toggleMode() {
  document.body.classList.toggle('dark');
  document.body.classList.toggle('light');
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
  if (!isNaN(e.key) || ['+', '-', '*', '/', '.', '(', ')'].includes(e.key))
    appendValue(e.key);
  else if (e.key === 'Enter') calculate();
  else if (e.key === 'Backspace') backspace();
  else if (e.key === '%') percentage();
});