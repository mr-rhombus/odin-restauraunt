const nav = document.querySelector("nav");

import "./style.css";

function render() {
  const buttons = ["Home", "Menu"];
  buttons.forEach((btnName) => {
    const btnEl = document.createElement("button");
    btnEl.textContent = btnName;
    nav.appendChild(btnEl);
  });
}

export { render };
