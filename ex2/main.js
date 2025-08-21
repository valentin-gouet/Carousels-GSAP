const image1Container = document.getElementById('image1Container');
const image2Container = document.getElementById('image2Container');
const image3Container = document.getElementById('image3Container');
const image1 = document.getElementById('image1');
const image2 = document.getElementById('image2');
const image3 = document.getElementById('image3');
const fullscreenContainer = document.querySelector('.fullscreen-container');
const fullscreenImage = document.getElementById('fullscreen-image');

image2Container.addEventListener('click', () => {
  const tempSrc = image1.src;
  image1.src = image2.src;
  image2.src = tempSrc;
});
image3Container.addEventListener('click', () => {
  const tempSrc = image1.src;
  image1.src = image3.src;
  image3.src = tempSrc;
});

image1Container.addEventListener('click', () => {
  const tempSrc = image1.src;
  fullscreenImage.src = tempSrc;

  fullscreenContainer.classList.add('active');
  
  void fullscreenContainer.offsetWidth;
  fullscreenContainer.style.opacity = "1";

  fullscreenContainer.addEventListener('click', () => {
    fullscreenContainer.style.opacity = "0";
    setTimeout(() => {
      fullscreenContainer.classList.remove('active');
    }, 300);
    }, {once: true});
});
