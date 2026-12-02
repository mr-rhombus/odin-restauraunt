import "./style.css";
import mixedSaladImg from "../../assets/mixed_salad.png";
import moomooCapreseImg from "../../assets/moomoo_caprese_salad.png";
import crossChopImg from "../../assets/cross_chop_salad.png";
import grassKnotImg from "../../assets/grass_knot_salad_wrap.png";
import fancyAppleImg from "../../assets/fancy_apple_curry.png";

const contentDiv = document.querySelector(".content");

function render() {
  // Salads
  const saladDiv = document.createElement("div");
  saladDiv.classList.add("meals-section");
  contentDiv.appendChild(saladDiv);

  const saladHdr = document.createElement("h2");
  saladHdr.textContent = "Salads";
  saladDiv.appendChild(saladHdr);

  saladDiv.appendChild(
    addMeal(
      mixedSaladImg,
      "Mixed Salad",
      "It's a basic salad, what more can I say?",
    ),
  );
  saladDiv.appendChild(
    addMeal(
      moomooCapreseImg,
      "Moomoo Caprese Salad",
      "A basic salad containing only cheese, tomatoes, and a splash of oil",
    ),
  );
  saladDiv.appendChild(
    addMeal(
      crossChopImg,
      "Cross Chop Salad",
      "A chopped salad delicately made with fine repeated cuts",
    ),
  );
  saladDiv.appendChild(
    addMeal(
      grassKnotImg,
      "Grass Knot Salad Wrap",
      "A hefty wrap filled with fresh vegetables. Together with the ginger sauce, they go down in no time",
    ),
  );

  // Curries
  const curryDiv = document.createElement("div");
  curryDiv.classList.add("meals-section");
  contentDiv.appendChild(curryDiv);

  const curryHdr = document.createElement("h2");
  curryHdr.textContent = "Curries";
  curryDiv.appendChild(curryHdr);

  curryDiv.appendChild(
    addMeal(
      fancyAppleImg,
      "Fancy Apple Curry",
      "A simple curry that lets the natural sweetness of its apples shine",
    ),
  );

  // Desserts
}

function addMeal(imgSrc, name, description) {
  const mealDiv = document.createElement("div");
  mealDiv.classList.add("meal");

  const mealPicDiv = document.createElement("div");
  mealPicDiv.classList.add("meal-pic");
  const mealPic = document.createElement("img");
  mealPic.src = imgSrc;
  mealPicDiv.appendChild(mealPic);
  mealDiv.appendChild(mealPicDiv);

  const mealInfoDiv = document.createElement("div");
  mealInfoDiv.classList.add("meal-info");
  const mealName = document.createElement("div");
  mealName.classList.add("meal-name");
  mealName.textContent = name;
  mealInfoDiv.appendChild(mealName);
  const mealDescription = document.createElement("div");
  mealDescription.classList.add("meal-description");
  mealDescription.textContent = description;
  mealInfoDiv.appendChild(mealDescription);

  mealDiv.appendChild(mealInfoDiv);

  return mealDiv;
}

export { render };
