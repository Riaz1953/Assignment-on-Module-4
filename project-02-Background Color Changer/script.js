document.querySelector(".btn").addEventListener("click", randomColor);

function randomColor() {
  let letter = "0123456789ABCDEF".split("");
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letter[Math.floor(Math.random() * 16)];
  }
  document.body.style.backgroundColor = color;
}

randomColor();
