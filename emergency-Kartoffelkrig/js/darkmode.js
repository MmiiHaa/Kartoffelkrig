const html = document.querySelector("html");
const btn = document.querySelector("#darkmode");

btn.addEventListener("click", toggleDark);

function toggleDark() {
  html.classList.toggle("dark");
  console.log(html);

  if (btn.textContent === "Dark mode") {
    btn.textContent = "Light mode";
  } else {
    btn.textContent = "Dark mode";
  }
}

/***Color til dark mode bg #695736-- #B64C0D, #D0D0D0, #720909, #412A17, #930000 */
