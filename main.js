const previousButton = document.getElementById("previous-button");
const nextButton = document.getElementById("next-button");
const imageBand = document.getElementById("image-band");
const allImages = document.getElementsByClassName("image");

let index = 0;
nextButton.addEventListener("click", () => {
  imageBand.classList.add('transition');
  index++;
  imageBand.style.transition = "transform 0.3s ease-in-out, opacity 0.3s ease";
  imageBand.style.transform = `translateX(${-index * 600}px)`;
  
  if (index >= 3) {
    index = 0;
    imageBand.style.transform = `translateX(0px)`;
  }
  setTimeout(() => {
    imageBand.classList.remove("transition");
  }, 300);
});

previousButton.addEventListener("click", () => {
  imageBand.classList.add('transition');
  index--;
  imageBand.style.transition = "transform 0.3s ease-in-out, opacity 0.3s ease";
  imageBand.style.transform = `translateX(${-index * 600}px)`;
  if (index < 0) {
    index = 2;
    imageBand.style.transform = `translateX(${-index * 600}px)`;
  }
  setTimeout(() => {
    imageBand.classList.remove("transition");
  }, 300);
});