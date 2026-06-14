const inputBoxEl = document.getElementById("input-box");
const listContainerEl = document.getElementById("list-container");
const addBtnEl = document.getElementById("addBtn");

function addTask() {
  if (inputBoxEl.value === "") {
    alert("You must write something!");
  } else {
    let li = document.createElement("li");
    li.textContent = inputBoxEl.value;
    listContainerEl.appendChild(li);

    let spanEl = document.createElement("span");
    spanEl.textContent = "\u00d7";
    li.appendChild(spanEl);

    inputBoxEl.value = "";
    saveData();
  }
}

function saveData() {
    localStorage.setItem("data", listContainerEl.innerHTML);
}

function showTask() {
    listContainerEl.innerHTML = localStorage.getItem("data");
}

addBtnEl.addEventListener("click", () => {
  addTask();
});
inputBoxEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
listContainerEl.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    event.target.classList.toggle("checked");
    saveData();
  } else if (event.target.tagName === "SPAN") {
    event.target.parentElement.remove();
    saveData();
  }
});

showTask();
inputBoxEl.focus();
