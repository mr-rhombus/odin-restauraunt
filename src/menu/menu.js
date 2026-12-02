import "./style.css";
import mixedSaladImg from "../assets/mixed_salad.png";

const contentDiv = document.querySelector(".content");

function render() {
  // Salads
  const saladDiv = document.createElement("div");
  saladDiv.classList.add("meals-section");
  contentDiv.appendChild(saladDiv);

  const saladHdr = document.createElement("h2");
  saladHdr.textContent = "Salads";
  saladDiv.appendChild(saladHdr);

  const mealDiv = document.createElement("div");
  mealDiv.classList.add("meal");

  const mealPicDiv = document.createElement("div");
  mealPicDiv.classList.add("meal-pic");
  const mealPic = document.createElement("img");
  mealPic.src = mixedSaladImg;
  mealPicDiv.appendChild(mealPic);
  mealDiv.appendChild(mealPicDiv);

  const mealInfoDiv = document.createElement("div");
  mealInfoDiv.classList.add("meal-info");
  const mealName = document.createElement("div");
  mealName.classList.add("meal-name");
  mealName.textContent = "Meal";
  mealInfoDiv.appendChild(mealName);
  const mealDescription = document.createElement("div");
  mealDescription.classList.add("meal-description");
  mealDescription.textContent = "meal desc";
  mealInfoDiv.appendChild(mealDescription);

  mealDiv.appendChild(mealInfoDiv);
  saladDiv.appendChild(mealDiv);

  // Curries

  // Desserts
}

export { render };
