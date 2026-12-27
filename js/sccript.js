const inputField = document.getElementById("confirm-input");
const deleteBtn = document.getElementById("delete-btn");
const statusMessage = document.getElementById("status-message");

inputField.addEventListener("keyup", () => {
  console.log(inputField.value);

  if (inputField.value == "Delete" || inputField.value == "Delete My Project") {
    deleteBtn.removeAttribute("disabled");
  } else {
    deleteBtn.setAttribute("disabled", true);
  }
});
// Ai
deleteBtn.addEventListener("click", () => {
  statusMessage.textContent = "Your project deleted successfully!";
  inputField.value = "";
  deleteBtn.setAttribute("disabled", true);

  setTimeout(() => {
    statusMessage.textContent = "";
  }, 3000);
});
// Ai
