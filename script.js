// Input
const button = document.getElementById("inputButton");
const input = document.getElementById("input");

button.addEventListener("click", () => {
  window.location.href = "../" + input.value;
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    button.click();
  }
});
