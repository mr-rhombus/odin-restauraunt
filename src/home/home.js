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
  contentDiv.appendChild(descriptionDiv);

  const p1 = document.createElement("div");
  p1.textContent =
    "Have you ever seen a Snorlax in the wild blocking your path? Did it infuriate you that your adventure was cut short on behalf of such a glutton? What if instead you could share in the spoils that Snorlax holds so dearly? Now you can with a taste of our delicious offerings here at the Snorlax Cafe!";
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
  const locationsDiv = document.createElement("div");
  locationsDiv.classList.add("home-card", "flex-col", "locations");
  const locHdr = document.createElement("h2");
  locHdr.textContent = "Locations";
  locationsDiv.appendChild(locHdr);
  contentDiv.appendChild(locationsDiv);

  const loc1 = document.createElement("div");
  loc1.classList.add("location");
  const loc1Route = document.createElement("p");
  loc1Route.textContent = "Route 12, south of Lavender Town";
  loc1.appendChild(loc1Route);
  const loc1Region = document.createElement("p");
  loc1Region.textContent = "Kanto Region";
  loc1.appendChild(loc1Region);
  locationsDiv.appendChild(loc1);

  const loc2 = document.createElement("div");
  loc2.classList.add("location");
  const loc2Route = document.createElement("p");
  loc2Route.textContent = "Route 16, west of Celadon City";
  loc2.appendChild(loc2Route);
  const loc2Region = document.createElement("p");
  loc2Region.textContent = "Kanto Region";
  loc2.appendChild(loc2Region);
  locationsDiv.appendChild(loc2);

  // Hours
}

export { render };
