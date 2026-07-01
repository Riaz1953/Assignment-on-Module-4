const counter = document.querySelector(".counter");
const operation = document.querySelector(".operation");

operation.addEventListener("click", (e) => {
  if (!e.target.classList.contains("btn")) return;
  //   console.log(e.target);
  if (e.target.classList.contains("decrement")) {
    // console.log("subtraction");
    counter.innerHTML = Number(counter.innerHTML) - 1;
  } else if (e.target.classList.contains("increment")) {
    // console.log("addition");
    counter.innerHTML = Number(counter.innerHTML) + 1;
  } else if (e.target.classList.contains("reset")) {
    // console.log("reset");
    counter.innerHTML = 0;
  }
});
