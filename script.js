const text = document.getElementById("text-input");
const button = document.getElementById("check-btn");
const result = document.getElementById("use-input");

button.addEventListener("click", () => {
  const value = text.value.trim();

  if (value === "") {
    result.textContent = "Please input a value";
    return;
  }
});


