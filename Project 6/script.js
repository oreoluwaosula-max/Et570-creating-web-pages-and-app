const container = document.getElementById("container");
const block = document.getElementById("animate");
const moveButton = document.getElementById("moveButton");

let timer = null;

function myMove() {
  // Do not start a second animation while one is already running.
  if (timer !== null) {
    return;
  }

  let posX = 0;
  let posY = 0;

  // Calculate the available travel distance from the actual element sizes.
  const maxX = container.clientWidth - block.offsetWidth;
  const maxY = container.clientHeight - block.offsetHeight;

  // Start from the top-left corner each time the button is clicked.
  block.style.left = "0px";
  block.style.top = "0px";
  moveButton.disabled = true;

  timer = window.setInterval(function frame() {
    // Move diagonally and clamp each direction to its own boundary.
    posX = Math.min(posX + 1, maxX);
    posY = Math.min(posY + 1, maxY);

    block.style.left = posX + "px";
    block.style.top = posY + "px";

    if (posX >= maxX && posY >= maxY) {
      window.clearInterval(timer);
      timer = null;
      moveButton.disabled = false;
    }
  }, 5);
}

moveButton.addEventListener("click", myMove);
