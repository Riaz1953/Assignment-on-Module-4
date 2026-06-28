const passwordDisplay = document.getElementById("passwordDisplay");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

// পাসওয়ার্ড জেনারেট করার ফাংশন
function generatePassword() {
  // পাসওয়ার্ডে কী কী ক্যারেক্টার থাকতে পারবে তার লিস্ট
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+=-";
  const passwordLength = 12; // কমপক্ষে ৮ ক্যারেক্টার (এখানে ১২ দেওয়া হয়েছে স্ট্রং পাসওয়ার্ডের জন্য)
  let password = "";

  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  // স্ক্রিনে পাসওয়ার্ডটি দেখানো
  passwordDisplay.value = password;
}

// জেনারেট বাটনে ক্লিক ইভেন্ট
generateBtn.addEventListener("click", generatePassword);

// কপি বাটনে ক্লিক ইভেন্ট
copyBtn.addEventListener("click", () => {
  if (passwordDisplay.value === "") {
    alert("Please generate a password first!");
    return;
  }

  // টেক্সট ক্লিপবোর্ডে কপি করা
  passwordDisplay.select();
  navigator.clipboard.writeText(passwordDisplay.value);

  alert("Password copied to clipboard! 📋");
});
