//task1
const themeBtn = document.querySelector("#theme");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

//task2
const menu = document.querySelector("#menu");
const badge = document.querySelector("#badge");
let count = 0;

menu.addEventListener("click", function (event) {
  if (event.target.classList.contains("add")) {
    count++;
    badge.textContent = "Order: " + count;
  }
});

//task3
const search = document.querySelector("#search");
const items = document.querySelectorAll(".item");

search.addEventListener("input", function () {
  const text = search.value.trim().toLowerCase();
  items.forEach(function (item) {
    const name = item.dataset.name.toLowerCase();
    item.hidden = !name.includes(text);
  });
});

//task4
const form = document.querySelector("#order-form");
const msg = document.querySelector("#msg");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const time = document.querySelector("#time").value;

  if (name === "") {
    msg.textContent = "Please type your name";
    msg.className = "error";
  } else {
    msg.textContent = "Thanks, " + name + "! Pick up at " + time;
    msg.className = "ok";
  }
});