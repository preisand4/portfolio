// Arithmetic uses explicit functions instead of evaluating a string.
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return b === 0 ? null : a / b; }
function operate(operator, a, b) {
  if (operator === "+") return add(a, b);
  if (operator === "-") return subtract(a, b);
  if (operator === "*") return multiply(a, b);
  if (operator === "/") return divide(a, b);
  return null;
}

let current = "0";
let first = null;
let operator = null;
let waiting = false;
let finished = false;
let error = false;
const display = document.querySelector("#display");
const expression = document.querySelector("#expression");
const signs = { "+": "+", "-": "−", "*": "×", "/": "÷" };
function show(note) {
  display.textContent = current;
  expression.textContent = note || (first !== null && operator ? first + " " + signs[operator] : "Ready");
}
function clear() {
  current = "0";
  first = null;
  operator = null;
  waiting = false;
  finished = false;
  error = false;
  show();
}
function enterDigit(digit) {
  if (error || finished) clear();
  if (waiting) {
    current = "0";
    waiting = false;
  }
  if (digit === "." && current.includes(".")) return;
  if (current.length >= 13) return;
  if (digit === ".") current += ".";
  else current = current === "0" ? digit : current + digit;
  show();
}
function calculate() {
  const second = Number(current);
  const oldOperator = operator;
  const value = operate(oldOperator, first, second);
  if (value === null || !Number.isFinite(value)) {
    error = true;
    current = "Error";
    first = null;
    operator = null;
    show(value === null ? "Cannot divide by zero." : "Result is too large.");
    return false;
  }
  // Limit the displayed number to twelve significant digits.
  const rounded = Number(value.toPrecision(12));
  current = String(rounded);
  return true;
}
function chooseOperator(next) {
  if (error) return;
  if (operator !== null && !waiting) {
    if (!calculate()) return;
  }
  first = Number(current);
  operator = next;
  waiting = true;
  finished = false;
  show();
}
function equals() {
  if (operator === null || waiting || error) return;
  const note = first + " " + signs[operator] + " " + current + " =";
  if (!calculate()) return;
  first = null;
  operator = null;
  waiting = false;
  finished = true;
  show(note);
}
function backspace() {
  if (error || finished) { clear(); return; }
  if (waiting) return;
  current = current.slice(0, -1) || "0";
  if (current === "-") current = "0";
  show();
}
function press(key) {
  if (/^[0-9.]$/.test(key)) enterDigit(key);
  else if (["+", "-", "*", "/"].includes(key)) chooseOperator(key);
  else if (key === "=") equals();
  else if (key === "clear") clear();
  else if (key === "backspace") backspace();
}
document.querySelector("#keys").addEventListener("click", event => {
  const button = event.target.closest("[data-key]");
  if (button) press(button.dataset.key);
});
document.addEventListener("keydown", event => {
  const key = event.key === "Enter" ? "=" : event.key === "Escape" ? "clear" : event.key === "Backspace" ? "backspace" : event.key;
  if (/^[0-9.]$/.test(key) || ["+", "-", "*", "/", "=", "clear", "backspace"].includes(key)) {
    event.preventDefault();
    press(key);
  }
});
show();
