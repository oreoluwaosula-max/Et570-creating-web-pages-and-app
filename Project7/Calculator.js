// Project #7 - Calculator
// Created by Ore-Oluwa Osula

function getNumbers() {
  const firstValue = document.getElementById("firstNumber").value.trim();
  const secondValue = document.getElementById("secondNumber").value.trim();

  if (firstValue === "" || secondValue === "") {
    showError("Please enter both numbers first.");
    return null;
  }

  const num1 = Number(firstValue);
  const num2 = Number(secondValue);

  if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
    showError("Please enter valid numbers.");
    return null;
  }

  clearError();
  return { num1, num2 };
}

function showResult(value) {
  const formattedValue = Number.isFinite(value)
    ? String(Number(value.toFixed(10)))
    : String(value);

  document.getElementById("result").textContent = formattedValue;
  clearError();
}

function showError(message) {
  document.getElementById("message").textContent = message;
  document.getElementById("result").textContent = "—";
}

function clearError() {
  document.getElementById("message").textContent = "";
}

function multiplyBy() {
  const numbers = getNumbers();
  if (!numbers) return;
  showResult(numbers.num1 * numbers.num2);
}

function sumBy() {
  const numbers = getNumbers();
  if (!numbers) return;
  showResult(numbers.num1 + numbers.num2);
}

function square1By() {
  const numbers = getNumbers();
  if (!numbers) return;
  showResult(numbers.num1 * numbers.num1);
}

function divideBy() {
  const numbers = getNumbers();
  if (!numbers) return;

  if (numbers.num2 === 0) {
    showError("You cannot divide by zero.");
    return;
  }

  showResult(numbers.num1 / numbers.num2);
}

function square2By() {
  const numbers = getNumbers();
  if (!numbers) return;
  showResult(numbers.num2 * numbers.num2);
}

function subtractBy() {
  const numbers = getNumbers();
  if (!numbers) return;
  showResult(numbers.num1 - numbers.num2);
}
