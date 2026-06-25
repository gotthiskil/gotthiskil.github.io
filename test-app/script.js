const clock = document.getElementById("clock");
const badge = document.getElementById("badge");
const count = document.getElementById("count");

function tick() {
  clock.textContent = new Date().toLocaleTimeString();
}
tick();
setInterval(tick, 1000);
badge.textContent = "deployed ✓";

let value = 0;
document.getElementById("inc").addEventListener("click", () => {
  value += 1;
  count.textContent = value;
});
document.getElementById("dec").addEventListener("click", () => {
  value -= 1;
  count.textContent = value;
});
