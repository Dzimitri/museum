const SLIDER_ID = "welcome-slider";
const TICK_INTERVAL_MS = 5000;

export class Slider {
  constructor(images) {
    const sliderRoot = document.getElementById(SLIDER_ID);

    if (!sliderRoot) {
      throw new Error("Slider not found.");
    }

    this.tickInterval = null;
    this.activeSlideIndex = 0;
    this.images = images;
    this.sliderRoot = sliderRoot;

    console.log(this.sliderRoot);
  }

  goToSlide(index, direction) {
    if (isAnimating) return;
    isAnimating = true;

    // скрытый текущий активный слайд
    const currentActive = sliderImage.querySelector(".welcome__image.active");
    if (currentActive) currentActive.classList.remove("active");

    // обновление currentSlide перед переходом
    currentSlide = (index + totalSlides) % totalSlides;

    // отоброжаемый новый активный слайд
    const slides = sliderImage.querySelectorAll(".welcome__image");
    slides[currentSlide].classList.add("active");

    // обновление пагинации и номер слайда
    updatePagination();
    updateSlideNumber();

    setTimeout(() => {
      isAnimating = false;
    }, 500);
  }

  tick() {
    this.tickInterval = setInterval(() => {
      this.activeSlideIndex += 1;
    }, TICK_INTERVAL_MS);
  }
}
