const textInput = document.getElementById("textInput");
const textPreview = document.getElementById("textPreview");

// ইনিশিয়ালি প্লেসহোল্ডার স্টাইল সেট করা
textPreview.classList.add("placeholder-text");

// ইনপুটে টাইপ করার সাথে সাথে লাইভ ট্র্যাক করার জন্য 'input' ইভেন্ট ব্যবহার করা হয়েছে
textInput.addEventListener("input", () => {
  const value = textInput.value.trim();

  if (value === "") {
    textPreview.textContent = "Type Something...";
    textPreview.classList.add("placeholder-text");
  } else {
    textPreview.textContent = textInput.value; // trim ছাড়া মূল ভ্যালু রাখা হয়েছে যেন স্পেসও শো করে
    textPreview.classList.remove("placeholder-text");
  }
});
