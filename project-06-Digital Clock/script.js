let h2 = document.querySelector("h2");
setInterval(() => {
  const date = new Date();

  let time = date.toLocaleTimeString();
  h2.innerText = time;
}, 1000);
