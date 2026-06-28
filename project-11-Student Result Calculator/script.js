document.getElementById("calculateBtn").addEventListener("click", () => {
  const bangla = parseFloat(document.getElementById("bangla").value);
  const english = parseFloat(document.getElementById("english").value);
  const math = parseFloat(document.getElementById("math").value);

  if (isNaN(bangla) || isNaN(english) || isNaN(math)) {
    alert("Please enter marks for all subjects!");
    return;
  }

  if (
    bangla < 0 ||
    bangla > 100 ||
    english < 0 ||
    english > 100 ||
    math < 0 ||
    math > 100
  ) {
    alert("Marks should be between 0 and 100!");
    return;
  }

  const total = bangla + english + math;

  const average = (total / 3).toFixed(2);

  let grade = "";

  if (bangla < 33 || english < 33 || math < 33) {
    grade = "F (Failed in one or more subjects)";
  } else if (average >= 80) {
    grade = "A+";
  } else if (average >= 70) {
    grade = "A";
  } else if (average >= 60) {
    grade = "A-";
  } else if (average >= 50) {
    grade = "B";
  } else if (average >= 40) {
    grade = "C";
  } else if (average >= 33) {
    grade = "D";
  } else {
    grade = "F";
  }

  document.getElementById("totalMarks").textContent = total;
  document.getElementById("averageMarks").textContent = parseFloat(average); //
  document.getElementById("grade").textContent = grade;

  document.getElementById("resultBox").style.display = "block";
});
