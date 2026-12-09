import gameData from "./gameData.js";

//splide carousel
document.addEventListener("DOMContentLoaded", function () {
  var splide = new Splide(".splide", {
    type: "loop",
    perPage: 1,
    autoplay: true,
    pauseOnHover: false,
    interval: 7000,
    arrows: false,
  });
  splide.mount();
});

//mobile hamburger menu event listener
document
  .getElementById("hamburger-icon")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const mobileLinks = document.querySelector(".mobile-links");
    mobileLinks.classList.toggle("show");
    const hamburgerIcon = document.getElementById("hamburger-icon");
    hamburgerIcon.classList.toggle("open");
    const header = document.querySelector("header");
    header.classList.toggle("expanded");
  });

//game modal event listeners
const modal = document.getElementById("game-modal");
const mediaElements = document.getElementById("modal-screens");
const creditsElements = document.getElementById("modal-credits");

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("click", () => {
    // when a game card is clicked, show the game modal with the corresponding game data
    const game = gameData[card.dataset.game]; // get the game data based on the card's data-game attribute
    if (!game) return;

    document.getElementById("game-modal-logo").src = game.logo; // set the logo image source
    document.getElementById("modal-play-btn").href = game.playLink; // set the play button link

    let mediaHTML = "";

    if (game.youtubeId) {
      // check if the game has a youtube video id, if so, embed the video in an iframe
      mediaHTML += `
        <iframe
          class="media-video"
          src="https://www.youtube.com/embed/${game.youtubeId}"
          title="${game.title} video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen>
        </iframe>`;
    }

    if (game.screenshots?.length) {
      // check if the game has screenshots, if so, create img elements for each screenshot
      mediaHTML += game.screenshots
        .map(
          (src) =>
            `<img class="media-img" src="${src}" alt="${game.title} screenshot">`,
        )
        .join("");
    }

    mediaElements.innerHTML = mediaHTML; // set the media elements innerHTML to the generated mediaHTML

    document.getElementById("modal-description").innerHTML = game.description
      .map((text) => `<p>${text}</p>`)
      .join(""); // set the description innerHTML to the generated description HTML

    if (game.credits?.length) {
      // check if the game has development credits, if so, create li elements for each credit
      creditsElements.style.display = "block";
      creditsElements.innerHTML = game.credits
        .map((c) => `<li><strong>${c.name}</strong> - ${c.role}</li>`)
        .join("");
    } else {
      creditsElements.style.display = "none";
      creditsElements.innerHTML = "";
    }

    if (game.status === "inDevelopment") {
      //check whether game is live or in development, and changes play button text accordingly
      document.getElementById("modal-play-btn").innerText = "LEARN MORE";
    } else {
      document.getElementById("modal-play-btn").innerText = "PLAY NOW";
    }

    modal.showModal();
  });
});

document
  .getElementById("close-modal")
  .addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

modal.addEventListener("close", () => {
  mediaElements.innerHTML = "";
});
