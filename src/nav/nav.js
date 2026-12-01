const nav = document.querySelector("nav");

import "./style.css";

function render() {
  const navContainer = document.createElement("div");
  navContainer.classList.add("nav-container");
  const buttons = ["Home", "Menu"];
  buttons.forEach((btnName) => {
    const btnEl = document.createElement("button");
    btnEl.id = btnName.toLowerCase();
    btnEl.textContent = btnName;
    navContainer.appendChild(btnEl);
  });
  nav.appendChild(navContainer);
}

export { render };
