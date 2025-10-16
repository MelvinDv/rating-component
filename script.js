let rating = 0;

function setRatingButtons() {
  let ratingContainer = document.querySelector(".rating-buttons");

  for (let i = 0; i < 5; i++) {
    let button = document.createElement("button");
    button.innerText = (i + 1).toString();
    button.setAttribute("value", (i + 1).toString());
    button.classList.add("rating-button");

    ratingContainer.appendChild(button);
  }
}

function selectRating(event) {
  if (event.target.classList.contains("rating-button")) {
    let buttons = document.querySelectorAll(".rating-button");
    buttons.forEach((btn) => btn.classList.remove("selected"));
    event.target.classList.add("selected");
    rating = event.target.value;
    if (rating != 0) {
      document.querySelector(".submit-button").disabled = false;
    }
  }
}

function submitRating() {
  if (rating === 0) return;
  let card = document.querySelector("#card-rating");
  card.style.display = "none";

  let ratingText = document.querySelector(".selected-rating");
  ratingText.innerText = `You selected ${rating} out of 5`;

  let thankYouCard = document.querySelector("#card-thankyou");
  thankYouCard.style.display = "block";
}

document
  .querySelector(".rating-buttons")
  .addEventListener("click", selectRating);

document
  .querySelector(".submit-button")
  .addEventListener("click", submitRating);

setRatingButtons();
