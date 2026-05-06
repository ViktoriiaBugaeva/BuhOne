// Слайдер
(function () {
  const slider = document.querySelector(".slider");

  if (slider) {
    const slides = slider.querySelectorAll(".slider__slide");
    const dots = slider.querySelectorAll(".slider__dot");
    const prevBtn = slider.querySelector(".slider__arrow--prev");
    const nextBtn = slider.querySelector(".slider__arrow--next");

    if (slides.length && prevBtn && nextBtn) {
      const autoplayDelay = 6000;
      const totalSlides = slides.length;
      let currentIndex = 0;
      let autoplayTimer = null;

      function goToSlide(index) {
        slides[currentIndex].classList.remove("slider__slide--active");
        dots[currentIndex].classList.remove("slider__dot--active");

        currentIndex = (index + totalSlides) % totalSlides;

        slides[currentIndex].classList.add("slider__slide--active");
        dots[currentIndex].classList.add("slider__dot--active");
      }

      function nextSlide() {
        goToSlide(currentIndex + 1);
      }

      function prevSlide() {
        goToSlide(currentIndex - 1);
      }

      function startAutoplay() {
        autoplayTimer = setInterval(nextSlide, autoplayDelay);
      }

      function restartAutoplay() {
        clearInterval(autoplayTimer);
        startAutoplay();
      }

      prevBtn.addEventListener("click", function () {
        prevSlide();
        restartAutoplay();
      });

      nextBtn.addEventListener("click", function () {
        nextSlide();
        restartAutoplay();
      });

      dots.forEach(function (dot) {
        dot.addEventListener("click", function (event) {
          const index = Number.parseInt(event.currentTarget.dataset.index, 10);
          goToSlide(index);
          restartAutoplay();
        });
      });

      startAutoplay();
    }
  }



// Попап
  const form = document.querySelector(".form");
  const popup = document.querySelector("#successPopup");

  if (!form || !popup) return;

  const closeButtons = popup.querySelectorAll("[data-popup-close]");
  const fields = form.querySelectorAll(".form__input");

  function openPopup() {
    popup.classList.add("popup--open");
    popup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-lock");
  }

  function closePopup() {
    popup.classList.remove("popup--open");
    popup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-lock");
  }

  function validateField(field) {
    const isValid = field.value.trim() !== "";
    field.classList.toggle("form__input--invalid", !isValid);
    return isValid;
  }

  fields.forEach(function (field) {
    field.addEventListener("input", function (event) {
      validateField(event.currentTarget);
    });
  });

  closeButtons.forEach(function (button) {
    button.addEventListener("click", closePopup);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let firstInvalid = null;

    fields.forEach(function (field) {
      const isValid = validateField(field);

      if (!isValid && firstInvalid === null) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    openPopup();
    form.reset();

    fields.forEach(function (field) {
      field.classList.remove("form__input--invalid");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && popup.classList.contains("popup--open")) {
      closePopup();
    }
  });
})();
