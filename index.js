const start = document.getElementById("start");
const stop = document.getElementById("stop");
const body = document.getElementById("body");

let intervalId = null;

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

start.addEventListener("click", () => {
  if (intervalId === null) {
    intervalId = setInterval(() => {
      body.style.backgroundColor = getRandomColor();
    }, 1000);
  }
});

stop.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
});
