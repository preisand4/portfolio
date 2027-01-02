// Small original practice examples based on Foundations topics.
function greet(name) { return "Hello, " + name + "!"; }
function addNumbers(a, b) { return a + b; }
function numberChecker(n) { return n % 2 === 0 ? "Even" : "Odd"; }
function add7(n) { return n + 7; }
function multiply(a, b) { return a * b; }
function capitalize(text) { return text ? text[0].toUpperCase() + text.slice(1).toLowerCase() : ""; }
function lastLetter(text) { return text.slice(-1); }
function repeatString(text, count) {
  let output = "";
  for (let i = 0; i < count; i++) output += text;
  return output;
}
function reverseString(text) { return text.split("").reverse().join(""); }
function removeFromArray(array, value) { return array.filter(item => item !== value); }
function sumAll(min, max) {
  let total = 0;
  for (let n = min; n <= max; n++) total += n;
  return total;
}
function leapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}
function toFahrenheit(celsius) { return celsius * 9 / 5 + 32; }
function toCelsius(fahrenheit) { return (fahrenheit - 32) * 5 / 9; }
function palindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, "");
  return clean === reverseString(clean);
}
function fibonacci(n) {
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a;
}
function getTheTitles(books) { return books.map(book => book.title); }
function average(numbers) { return numbers.reduce((sum, n) => sum + n, 0) / numbers.length; }
function oldest(people) {
  return people.reduce((best, person) => person.age > best.age ? person : best);
}

const books = [{title: "Dune"}, {title: "The Hobbit"}];
const examples = [
  ["Variables and operators", "let score = 4; score += 1", () => { let score = 4; score += 1; return score; }, 5],
  ["Text and strings", "greet('Sandors')", () => greet("Sandors"), "Hello, Sandors!"],
  ["Arithmetic", "addNumbers(14, 8)", () => addNumbers(14, 8), 22],
  ["Conditions and remainder", "numberChecker(7)", () => numberChecker(7), "Odd"],
  ["Function argument", "add7(10)", () => add7(10), 17],
  ["Two parameters", "multiply(8, 3)", () => multiply(8, 3), 24],
  ["String methods", "capitalize('jAVAsCRIPT')", () => capitalize("jAVAsCRIPT"), "Javascript"],
  ["Last character", "lastLetter('Odin')", () => lastLetter("Odin"), "n"],
  ["For loop", "repeatString('JS ', 3)", () => repeatString("JS ", 3), "JS JS JS "],
  ["Array conversion", "reverseString('code')", () => reverseString("code"), "edoc"],
  ["Array filter", "removeFromArray([2,4,6], 4)", () => removeFromArray([2,4,6], 4), [2,6]],
  ["Sum a range", "sumAll(1, 5)", () => sumAll(1, 5), 15],
  ["Boolean and logical operators", "leapYear(2028)", () => leapYear(2028), true],
  ["Temperature conversion", "toFahrenheit(20)", () => toFahrenheit(20), 68],
  ["Reverse conversion", "toCelsius(68)", () => toCelsius(68), 20],
  ["Palindrome", "palindrome('Never odd or even')", () => palindrome("Never odd or even"), true],
  ["Fibonacci", "fibonacci(8)", () => fibonacci(8), 21],
  ["Objects and map", "getTheTitles(books)", () => getTheTitles(books), ["Dune", "The Hobbit"]],
  ["Reduce", "average([8, 9, 10])", () => average([8,9,10]), 9],
  ["Object array", "oldest([{name:'Alex',age:30},{name:'Sam',age:25}]).name", () => oldest([{name:"Alex",age:30},{name:"Sam",age:25}]).name, "Alex"]
];
const examplesBox = document.querySelector("#examples");
function printValue(value) { return JSON.stringify(value); }
function runExamples() {
  examplesBox.replaceChildren();
  let passed = 0;
  examples.forEach(([title, code, fn, expected]) => {
    const actual = fn();
    const matches = printValue(actual) === printValue(expected);
    if (matches) passed++;
    const card = document.createElement("article");
    card.className = "example";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const source = document.createElement("pre");
    source.textContent = code;
    const output = document.createElement("p");
    output.textContent = "Result: " + printValue(actual);
    const check = document.createElement("p");
    check.className = matches ? "pass" : "fail";
    check.textContent = matches ? "Pass" : "Expected: " + printValue(expected);
    card.append(heading, source, output, check);
    examplesBox.appendChild(card);
  });
  document.querySelector("#summary").textContent = passed + " of " + examples.length + " examples passed.";
}
document.querySelector("#run").addEventListener("click", runExamples);

const shoppingList = document.querySelector("#shopping-list");
const form = document.querySelector("#shopping-form");
const input = document.querySelector("#item");
function updateCount() {
  const count = shoppingList.children.length;
  document.querySelector("#item-count").textContent = count + (count === 1 ? " item" : " items");
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const row = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = text;
  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.addEventListener("click", () => { row.remove(); updateCount(); });
  row.append(label, remove);
  shoppingList.appendChild(row);
  input.value = "";
  input.focus();
  updateCount();
});
