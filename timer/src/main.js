const hrsInput = document.querySelector(".hrs");
const minInput = document.querySelector(".min");
const secInput = document.querySelector(".sec");

const startButton = document.querySelector(".start");
const resetButton = document.querySelector(".reset");

startButton.addEventListener("click", () => {
  const hrsValue = parseInt(hrsInput.value);
  const minValue = parseInt(minInput.value);
  const secValue = parseInt(secInput.value);

  let totalTime = hrsValue * 3600 + minValue * 60 + secValue;

  const watch = setInterval(() => {
    if (totalTime === 1) {
      clearInterval(watch);
    }

    totalTime = totalTime - 1;

    hrsInput.value = String(Math.floor(totalTime / 3600)).padStart(2, "0");
    minInput.value = String(Math.floor(totalTime / 60)).padStart(2, "0");
    secInput.value = String(Math.floor(totalTime % 60)).padStart(2, "0");
  }, 1000);
});
