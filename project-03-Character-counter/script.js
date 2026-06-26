const textarea = document.getElementById("textarea");
const character = document.querySelector(".character");
const word = document.querySelector(".word");

textarea.addEventListener("input", () => {
  let text = textarea.value;
  character.innerText = text.length;
  let cleanText = text.trim();
  if (cleanText === "") {
    word.innerText = 0;
  } else {
    let wordsArray = cleanText.split(/\s+/);
    word.innerText = wordsArray.length;
  }
});
