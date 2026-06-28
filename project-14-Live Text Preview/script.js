const textInput = document.getElementById("textInput");
const textPreview = document.getElementById("textPreview");

textPreview.classList.add("placeholder-text");

textInput.addEventListener("input", () => {
  const value = textInput.value.trim();

  if (value === "") {
    textPreview.textContent = "Type Something...";
    textPreview.classList.add("placeholder-text");
  } else {
    textPreview.textContent = textInput.value;
    textPreview.classList.remove("placeholder-text");
  }
});
