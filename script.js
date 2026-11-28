const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
const history = document.querySelector('#history');
let current = '0';
let previous = null;
let operator = null;
let newNumber = false;
const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function format(value) {
  return String(value).replace('.', ',');
}
function updateDisplay() {
  display.textContent = format(current);
  expression.textContent = operator === null ? '' : `${format(previous)} ${symbols[operator]}`;
}
function clear() {
  current = '0'; previous = null; operator = null; newNumber = false;
}
function fail() {
  clear(); current = 'Erro'; newNumber = true;
}
function addHistory(text) {
  const item = document.createElement('li');
  item.textContent = text;
  history.prepend(item);
}
function setResult(value) {
  if (!Number.isFinite(value)) { fail(); return false; }
  current = String(Number(value.toPrecision(12)));
  newNumber = true;
  return true;
}
// Operações
function calculate(a, b, op) {
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b === 0 ? NaN : a / b;
  }
}
function equals() {
  if (operator === null || newNumber || current === 'Erro') return;
  const text = `${format(previous)} ${symbols[operator]} ${format(current)}`;
  const result = calculate(previous, Number(current), operator);
  previous = null; operator = null;
  if (setResult(result)) addHistory(`${text} = ${format(current)}`);
}
function handleKey(key) {
  if (key === 'C') clear();
  else if (/^[0-9]$/.test(key) || key === '.') {
    if (newNumber || current === 'Erro') { current = '0'; newNumber = false; }
    if (key === '.') { if (!current.includes('.')) current += '.'; }
    else if (current.length < 16) current = current === '0' ? key : current + key;
  } else if (key === 'Backspace') {
    if (current === 'Erro') clear();
    else if (!newNumber) { current = current.slice(0, -1); if (!current || current === '-') current = '0'; }
  } else if (Object.hasOwn(symbols, key) && current !== 'Erro') {
    if (operator !== null && !newNumber) equals();
    if (current !== 'Erro') { previous = Number(current); operator = key; newNumber = true; }
  } else if (key === '=') equals();
  else if ((key === 'sqrt' || key === '%') && current !== 'Erro') {
    if (operator !== null && newNumber) return;
    const value = Number(current);
    const text = key === 'sqrt' ? `√(${format(current)})` : `${format(current)}%`;
    if (setResult(key === 'sqrt' ? Math.sqrt(value) : value / 100)) {
      addHistory(`${text} = ${format(current)}`);
      if (operator !== null) newNumber = false;
    }
  }
  updateDisplay();
}
document.querySelectorAll('[data-key]').forEach(button => {
  button.addEventListener('click', () => handleKey(button.dataset.key));
});
document.addEventListener('keydown', event => {
  const aliases = { Enter: '=', Escape: 'C', Delete: 'C', ',': '.', c: 'C' };
  if (event.key === 'Enter' && document.activeElement?.tagName === 'BUTTON') document.activeElement.blur();
  const key = aliases[event.key] || event.key;
  if (/^[0-9.+*/%=-]$/.test(key) || ['C', 'Backspace'].includes(key)) {
    event.preventDefault(); handleKey(key);
  }
});
document.querySelector('#theme').addEventListener('click', () => document.body.classList.toggle('dark'));
document.querySelector('#clear-history').addEventListener('click', () => history.replaceChildren());
