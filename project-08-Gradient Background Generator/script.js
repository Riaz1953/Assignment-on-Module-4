const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const outputColor = document.getElementById("output-color");
const outputCode = document.getElementById("output-code");
const hexCodeString = "0123456789abcdef";

let randomHexColor = () => {
  let hexCode = "#";
  for (let i = 0; i < 6; i++) {
    hexCode += hexCodeString[Math.floor(Math.random() * hexCodeString.length)];
  }
  return hexCode;
};

let generateGradient = () => {
  let colorOne = randomHexColor();
  let colorTwo = randomHexColor();
  let angle = Math.floor(Math.random() * 360);
  outputColor.style.background = `linear-gradient(${angle}deg, ${colorOne}, ${colorTwo})`;
  outputCode.value = `linear-gradient(${angle}deg, ${colorOne}, ${colorTwo})`;
};
copyBtn.addEventListener("click", () => {
  outputCode.select();
  document.execCommand("copy");
  alert("code copied to clipbord");
});

generateBtn.addEventListener("click", generateGradient);
window.onload = generateGradient;
