const track = document.querySelector('.carousel-track');
const items = Array.from(track.children);
const prevButton = document.getElementById('prevBtn');
const nextButton = document.getElementById('nextBtn');

let itemWidth = items[0].getBoundingClientRect().width + 16; // margin
let index = 1; // start bij eerste echte item

// initial position
track.style.transform = `translateX(${-itemWidth * index}px)`;

// update itemWidth on resize
window.addEventListener('resize', () => {
  itemWidth = items[0].getBoundingClientRect().width + 16;
  track.style.transition = 'none';
  track.style.transform = `translateX(${-itemWidth * index}px)`;
});

// move to index helper
function moveToIndex(newIndex) {
  track.style.transition = 'transform 0.5s ease';
  track.style.transform = `translateX(${-itemWidth * newIndex}px)`;
  index = newIndex;
}

nextButton.addEventListener('click', () => moveToIndex(index + 1));
prevButton.addEventListener('click', () => moveToIndex(index - 1));

// seamless infinite loop
track.addEventListener('transitionend', () => {
  if (index === 0) { // first duplicate
    track.style.transition = 'none';
    index = items.length - 2;
    track.style.transform = `translateX(${-itemWidth * index}px)`;
  }
  if (index === items.length - 1) { // last duplicate
    track.style.transition = 'none';
    index = 1;
    track.style.transform = `translateX(${-itemWidth * index}px)`;
  }
});
