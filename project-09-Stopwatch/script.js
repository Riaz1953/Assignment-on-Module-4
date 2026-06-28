let timer;
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

function stopwatch() {
  milliseconds++;

  if (milliseconds >= 100) {
    // 100 blocks of 10ms = 1 second
    milliseconds = 0;
    seconds++;

    if (seconds >= 60) {
      seconds = 0;
      minutes++;

      if (minutes >= 60) {
        minutes = 0;
        hours++;
      }
    }
  }

  // Format numbers to always show two digits
  let dMS = milliseconds < 10 ? "0" + milliseconds : milliseconds;
  let dSeconds = seconds < 10 ? "0" + seconds : seconds;
  let dMinutes = minutes < 10 ? "0" + minutes : minutes;
  let dHours = hours < 10 ? "0" + hours : hours;

  // Update the DOM
  document.getElementById("display").innerHTML =
    `${dHours}:${dMinutes}:${dSeconds}.<span id="ms-display">${dMS}</span>`;
}

function startStop() {
  const btn = document.getElementById("startStopBtn");

  if (!isRunning) {
    // Runs the function every 10 milliseconds
    timer = window.setInterval(stopwatch, 10);
    btn.innerHTML = "Stop";
    btn.classList.add("stop");
    isRunning = true;
  } else {
    window.clearInterval(timer);
    btn.innerHTML = "Start";
    btn.classList.remove("stop");
    isRunning = false;
  }
}

function reset() {
  window.clearInterval(timer);
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  isRunning = false;

  document.getElementById("display").innerHTML =
    '00:00:00.<span id="ms-display">00</span>';
  const btn = document.getElementById("startStopBtn");
  btn.innerHTML = "Start";
  btn.classList.remove("stop");
}
