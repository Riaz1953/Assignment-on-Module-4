function calculateAge(event) {
  if (event) event.preventDefault();

  const birtdateInput = document.getElementById("birtdate").value;

  if (!birtdateInput) {
    document.getElementById("result").innerText =
      "Please select a valid birthdate.";
    return;
  }

  const birthDate = new Date(birtdateInput);
  const today = new Date();
  if (birthDate > today) {
    resultDisplay.textContent = "Birthdate cannot be in the future!";
    return;
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;

    const previousMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      0,
    ).getDate();
    days += previousMonth;
  }

  if (months < 0) {
    years--; // Borrow 1 year
    months += 12;
  }

  document.getElementById("result").innerText =
    `Your Age is ${years} years, ${months} months, and ${days} days.`;
}
