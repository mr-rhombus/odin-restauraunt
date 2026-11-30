import bannerImg from "../../assets/sleep_banner.png";
import "./style.css";

const contentDiv = document.querySelector(".content");

function render() {
  // "Hero" img
  const imgDiv = document.createElement("div");
  imgDiv.classList.add("home-img");
  const imgEl = document.createElement("img");
  imgEl.src = bannerImg;
  imgDiv.appendChild(imgEl);
  contentDiv.appendChild(imgDiv);

  // Description and attestation
  const descriptionDiv = document.createElement("div");
  descriptionDiv.classList.add("home-card");

  const p1 = document.createElement("div");
  p1.textContent =
    "Have you ever seen a Snorlax in the wild blocking your path? Did it infuriate you that your adventure was cut short on behalf of such a glutton? What if instead you could share in the spoils that Snorlax holds so dearly? Now you can with a taste of our delicious offerings here at the Snorlax Cafe!";
  contentDiv.appendChild(descriptionDiv);
  descriptionDiv.appendChild(p1);

  const attestation = document.createElement("div");
  const bq = document.createElement("blockquote");
  const bqPara = document.createElement("p");
  bqPara.textContent =
    "I just can't get enough of that Beanburger Curry, and don't get me started on the Sweet Scent Chocolate Cake dessert!";
  bq.appendChild(bqPara);
  const bqSource = document.createElement("p");
  bqSource.classList.add("quote-author");
  bqSource.textContent = "—Pikachu";
  attestation.appendChild(bq);
  attestation.appendChild(bqSource);
  descriptionDiv.appendChild(attestation);

  // Locations

  // Hours
}

export { render };
