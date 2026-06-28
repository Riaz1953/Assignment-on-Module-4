function calculate(operation) {
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultElement = document.getElementById("resultValue");

  if (isNaN(num1) || isNaN(num2)) {
    resultElement.textContent = "Please enter both numbers!";
    resultElement.style.color = "red";
    return;
  }

  resultElement.style.color = "#28a745";
  let result = 0;

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        resultElement.textContent = "Cannot divide by zero!";
        resultElement.style.color = "red";
        return;
      }
      result = num1 / num2;
      break;
    default:
      result = 0;
  }

  resultElement.textContent = Number(result.toFixed(4));
}
