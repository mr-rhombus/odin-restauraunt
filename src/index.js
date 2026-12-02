import { render as renderNav } from "./nav/nav.js";
import { render as renderHome } from "./home/home.js";
import { render as renderMenu } from "./menu/menu.js";
import "./style.css";

renderHome();
renderNav();

const homeBtn = document.querySelector("nav button#home");
homeBtn.classList.toggle("is-active");

const contentDiv = document.querySelector(".content");

let activePage = "home";
const renderHandlers = {
  home: renderHome,
  menu: renderMenu,
};

const navBtns = document.querySelectorAll("nav button");
navBtns.forEach((btn) =>
  btn.addEventListener("click", (e) => {
    toggleActiveTab(e.currentTarget);
  }),
);

function toggleActiveTab(clickedBtn) {
  if (activePage !== clickedBtn.id) {
    activePage = clickedBtn.id;
    navBtns.forEach((btn) => btn.classList.toggle("is-active"));
  }
  contentDiv.replaceChildren();
  renderHandlers[activePage]();
}
