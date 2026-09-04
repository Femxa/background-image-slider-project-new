const pictures = [
  "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=85"
];

const imageContainer = document.querySelector(".img-container");
const leftButton = document.querySelector(".btn-left");
const rightButton = document.querySelector(".btn-right");
let currentPicture = 0;

function showPicture() {
  imageContainer.style.backgroundImage = `url("${pictures[currentPicture]}")`;
}

function changePicture(step) {
  currentPicture += step;

  if (currentPicture < 0) {
    currentPicture = pictures.length - 1;
  }

  if (currentPicture === pictures.length) {
    currentPicture = 0;
  }

  showPicture();
}

leftButton.addEventListener("click", function() {
  changePicture(-1);
});

rightButton.addEventListener("click", function() {
  changePicture(1);
});

showPicture();
