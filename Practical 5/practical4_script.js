// Show the answer on the page
function showResult(value) {
  document.getElementById("result").textContent = "Result: " + value;
}

// Check that both boxes have a number
function isEmpty() {
  let a = document.getElementById("num1").value;
  let b = document.getElementById("num2").value;
  return a === "" || b === "";
}

// Read a number from an input box
function getNumber(id) {
  return Number(document.getElementById(id).value);
}

function add() {
  if (isEmpty()) {
    showResult("Please enter both numbers");
  } else {
    showResult(getNumber("num1") + getNumber("num2"));
  }
}

function subtract() {
  if (isEmpty()) {
    showResult("Please enter both numbers");
  } else {
    showResult(getNumber("num1") - getNumber("num2"));
  }
}

function multiply() {
  if (isEmpty()) {
    showResult("Please enter both numbers");
  } else {
    showResult(getNumber("num1") * getNumber("num2"));
  }
}

function divide() {
  if (isEmpty()) {
    showResult("Please enter both numbers");
  } else if (getNumber("num2") === 0) {
    showResult("Cannot divide by zero");
  } else {
    showResult(getNumber("num1") / getNumber("num2"));
  }
}

document.getElementById("addBtn").addEventListener("click", add);
document.getElementById("subBtn").addEventListener("click", subtract);
document.getElementById("mulBtn").addEventListener("click", multiply);
document.getElementById("divBtn").addEventListener("click", divide);
