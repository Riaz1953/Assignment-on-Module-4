const counter = document.querySelector(".counter");
const operation = document.querySelector(".operation");
// const counter = document.querySelector(".counter");

operation.addEventListener("click", (e) => {
  //   console.log(e.target);
  if (e.target.classList.contains("subtraction")) {
    // console.log("subtraction");
    counter.innerHTML = Number(counter.innerHTML) - 1;
  } else if (e.target.classList.contains("addition")) {
    // console.log("addition");
    counter.innerHTML = Number(counter.innerHTML) + 1;
  } else if (e.target.classList.contains("reset")) {
    // console.log("reset");
    counter.innerHTML = 0;
  }
});
