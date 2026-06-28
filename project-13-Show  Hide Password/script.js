const passwordInput = document.getElementById("passwordInput");
const toggleBtn = document.getElementById("toggleBtn");

// বাটনে ক্লিক করলে পাসওয়ার্ড টাইপ টগল করার লজিক
toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.textContent = "Hide";
  } else {
    passwordInput.type = "password";
    toggleBtn.textContent = "Show";
  }
});
