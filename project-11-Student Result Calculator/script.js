document.getElementById("calculateBtn").addEventListener("click", () => {
  // Input ভ্যালুগুলো রিড করা এবং নাম্বারে কনভার্ট করা
  const bangla = parseFloat(document.getElementById("bangla").value);
  const english = parseFloat(document.getElementById("english").value);
  const math = parseFloat(document.getElementById("math").value);

  // ইনপুট ভ্যালিডেশন চেক (কোনো ফিল্ড খালি আছে কিনা বা কোনো সাবজেক্টে ফেইল মার্কস/ভুল মার্কস আছে কিনা)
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

  // ১. Total Marks ক্যালকুলেশন
  const total = bangla + english + math;

  // ২. Average Marks ক্যালকুলেশন (দশমিকের পর ২ ঘর পর্যন্ত ফিক্সড করা)
  const average = (total / 3).toFixed(2);

  // ৩. Grade নির্ধারণের লজিক (স্ট্যান্ডার্ড গ্রেডিং)
  let grade = "";

  // কোনো একটি বিষয়ে ফেল (যেমন ৩৩ এর কম) করলে ওভারঅল গ্রেড F হবে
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

  // UI-তে আউটপুট আপডেট করা
  document.getElementById("totalMarks").textContent = total;
  document.getElementById("averageMarks").textContent = parseFloat(average); // অতিরিক্ত .০০ সরানোর জন্য আবার parseFloat
  document.getElementById("grade").textContent = grade;

  // রেজাল্ট বক্সটি স্ক্রিনে দেখানো
  document.getElementById("resultBox").style.display = "block";
});
