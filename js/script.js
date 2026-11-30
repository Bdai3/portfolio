// Mobile navigation and automatic footer year.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const carousel = document.getElementById("project-carousel");
const track = document.getElementById("project-track");
const previousButton = document.getElementById("project-prev");
const nextButton = document.getElementById("project-next");

if (carousel && track && previousButton && nextButton) {

  const slides = Array.from(track.children);
  const autoplayDelay = 6000;

  let autoplay;

  function getScrollAmount() {
    if (!slides.length) return 0;

    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;

    return slideWidth + gap;
  }

  function moveNext() {
    const atEnd =
      carousel.scrollLeft + carousel.clientWidth >=
      carousel.scrollWidth - 5;

    if (atEnd) {
      carousel.scrollTo({
        left: 0,
        behavior: "smooth"
      });
    } else {
      carousel.scrollBy({
        left: getScrollAmount(),
        behavior: "smooth"
      });
    }
  }

  function movePrevious() {
    const atStart = carousel.scrollLeft <= 5;

    if (atStart) {
      carousel.scrollTo({
        left: carousel.scrollWidth,
        behavior: "smooth"
      });
    } else {
      carousel.scrollBy({
        left: -getScrollAmount(),
        behavior: "smooth"
      });
    }
  }

  previousButton.addEventListener("click", () => {
    movePrevious();
    restartAutoplay();
  });

  nextButton.addEventListener("click", () => {
    moveNext();
    restartAutoplay();
  });

  // Convert the mouse wheel's vertical movement
  // into horizontal movement over the carousel.
  carousel.addEventListener("wheel", (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      carousel.scrollLeft += event.deltaY;
    }
  }, { passive: false });

  // Automatically move every 6 seconds.
  function startAutoplay() {
    stopAutoplay();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    autoplay = setInterval(moveNext, autoplayDelay);
  }

  function stopAutoplay() {
    clearInterval(autoplay);
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  // Pause while the visitor interacts with the carousel.
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);

  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  carousel.addEventListener("touchstart", stopAutoplay);
  carousel.addEventListener("touchend", startAutoplay);

  startAutoplay();
}
