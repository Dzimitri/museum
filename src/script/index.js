import { Slider } from "./Slider";

document.addEventListener("DOMContentLoaded", () => {
  //-------BurgerMenu-------//
  const burgerMenu = document.querySelector(".hamburger");
  const burgerPanel = document.querySelector(".nav-menu");
  const links = document.querySelectorAll(".nav-menu a");
  const burgerContainer = document.querySelector(".burger-container");

  const hiddenText = document.querySelector(".welcome-content");

  burgerMenu.addEventListener("click", () => {
    burgerMenu.classList.toggle("active");
    burgerPanel.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
    hiddenText.classList.toggle("opacity-active");
    burgerContainer.classList.toggle("active");
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      burgerMenu.classList.remove("active");
      burgerPanel.classList.remove("active");
      document.body.classList.remove("no-scroll");
      hiddenText.classList.remove("opacity-active");
      burgerContainer.classList.remove("active");
    });
  });

  //-------WelcomeSlider-------//

  const slider = document.querySelector(".welcome-slider");
  const sliderImage = document.querySelector(".welcome-slider__image");
  const images = [
    "./src/assets/image/welcome-slider/1.jpg",
    "./src/assets/image/welcome-slider/2.jpg",
    "./src/assets/image/welcome-slider/3.jpg",
    "./src/assets/image/welcome-slider/4.jpg",
    "./src/assets/image/welcome-slider/5.jpg",
  ];
  new Slider(images);
  const pagination = document.querySelectorAll(".slide-pagination");
  const arrowLeft = document.querySelector(".arrow-left");
  const arrowRight = document.querySelector(".arrow-right");
  const slideNum = document.querySelector(".welcome-span");
  const totalSlides = images.length;

  // общее количество слайдов
  document.querySelectorAll(".welcome-span")[1].textContent = String(
    totalSlides
  ).padStart(2, "0");

  let currentSlide = 0;
  let isAnimating = false;
  let startX = 0;
  let endX = 0;
  let distX = 0;
  let distY = 0;

  // объявление слайдера
  function initSlider() {
    // очистка контейнера
    sliderImage.innerHTML = "";

    images.forEach((image, index) => {
      const img = document.createElement("img");
      img.src = image;
      img.classList.add("welcome__image");
      if (index === 0) img.classList.add("active");
      sliderImage.appendChild(img);
    });
    updatePagination();
    updateSlideNumber();
  }
  /*
    // обновление позиции слайдера
    function updateSliderPosition() {
        const slideWidth = slider.offsetWidth;
        sliderImage.style.transform = `translateX(-${(currentSlide + 1) * slideWidth}px)`;
        sliderImage.style.transition = 'transform 0.5s ease-in-out';
    }*/

  // переход к конкретному слайду
  function goToSlide(index, direction) {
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

  // обновление пагинации
  function updatePagination() {
    pagination.forEach((bullet, index) => {
      bullet.classList.toggle("active-pagination", index === currentSlide);
    });
  }

  // обновление номера текущего слайда
  function updateSlideNumber() {
    slideNum.textContent = String(currentSlide + 1).padStart(2, "0");
  }

  // обработчики событий для стрелок
  arrowLeft.addEventListener("click", () => {
    if (!isAnimating) {
      goToSlide(currentSlide - 1, "left");
    }
  });

  arrowRight.addEventListener("click", () => {
    if (!isAnimating) {
      goToSlide(currentSlide + 1, "right");
    }
  });

  // обработчики событий для пагинации
  pagination.forEach((bullet, index) => {
    bullet.addEventListener("click", () => {
      if (!isAnimating && index !== currentSlide) {
        const direction = index > currentSlide ? "right" : "left";
        goToSlide(index, direction);
      }
    });
  });

  // обработчики событий для свайпов
  //   slider.addEventListener("touchstart", (e) => {
  //     startX = e.touches[0].pageX;
  //   });

  //   slider.addEventListener("touchmove", (e) => {
  //     if (!isAnimating) {
  //       endX = e.touches[0].pageX;
  //     }
  //   });

  //   slider.addEventListener("touchend", () => {
  //     if (!isAnimating && startX !== endX) {
  //       if (startX - endX > 50) {
  //         goToSlide(currentSlide + 1, "right");
  //       } else if (endX - startX > 50) {
  //         goToSlide(currentSlide - 1, "left");
  //       }
  //     }
  //     startX = 0;
  //     endX = 0;
  //   });

  // инициализация при загрузке
  //   initSlider();
  /*
    // ресайз обработчик
    window.addEventListener('resize', () => {
        updateSliderPosition();
    });*/

  let isMouseDown = false;

  // обработчик нажатия кнопки мыши
  //   slider.addEventListener("mousedown", (e) => {
  //     isMouseDown = true;
  //     startX = e.pageX;
  //     e.preventDefault(); // предотвращение выделения текста при перетаскивании
  //   });

  // обработчик движения мыши
  document.addEventListener("mousemove", (e) => {
    if (!isMouseDown || isAnimating) return;
    endX = e.pageX;
  });
  /*
    // обработчик отпускания кнопки мыши
    document.addEventListener('mouseup', () => {
        if (!isMouseDown) return;
        isMouseDown = false;

        if (Math.abs(startX - endX) > 50) { // минимальное расстояние для свайпа
            if (startX > endX) {
                // свайп вправо (переход к следующему слайду)
                goToSlide(currentSlide + 1, 'right');
            } else {
                // свайп влево (переход к предыдущему слайду)
                goToSlide(currentSlide - 1, 'left');
            }
        }
        startX = 0;
        endX = 0;
    });*/
});
