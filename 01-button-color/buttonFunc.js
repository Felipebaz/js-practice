const button = document.getElementById("btn");

function changeButtonColor() {
  button.style.backgroundColor = "blue";
  button.style.color = "white";
}

button.addEventListener("click", changeButtonColor);
