function calculate(operation) {
  // ইনপুট ভ্যালুগুলোকে পড়া এবং ফ্লোটে কনভার্ট করা
  const num1 = parseFloat(document.getElementById("num1").value);
  const num2 = parseFloat(document.getElementById("num2").value);
  const resultElement = document.getElementById("resultValue");

  // ইনপুট ভ্যালিডেশন চেক
  if (isNaN(num1) || isNaN(num2)) {
    resultElement.textContent = "Please enter both numbers!";
    resultElement.style.color = "red";
    return;
  }

  resultElement.style.color = "#28a745"; // রিসেট গ্রিন কালার
  let result = 0;

  // অপারেশন চেক করার লজিক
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

  // রেজাল্ট স্ক্রিনে দেখানো (প্রয়োজনে দশমিকের পর সর্বোচ্চ ৪ ঘর রাখা)
  resultElement.textContent = Number(result.toFixed(4));
}
