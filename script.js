// Header shadow on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 10) header.classList.add("scrolled");
  else header.classList.remove("scrolled");
});

// Placement carousels, started once the DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  // PLACEMENT STUDENTS: one or two cards at a time
  new Swiper(".placementSwiper", {
    loop: true,
    speed: 800,
    spaceBetween: 20,
    slidesPerView: 1,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    navigation: {
      prevEl: ".placement-prev",
      nextEl: ".placement-next",
    },
    breakpoints: {
      768: { slidesPerView: 2 },
      992: { slidesPerView: 1 },
      1250: { slidesPerView: 2 },
    },
  });

  // INDUSTRY TIE-UPS: two logo rows moving in opposite directions
  [".tieupSwiperTop", ".tieupSwiperBottom"].forEach((selector, row) => {
    new Swiper(selector, {
      loop: true,
      speed: 3000,
      spaceBetween: 16,
      slidesPerView: 3,
      allowTouchMove: false,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: row === 1,
      },
      breakpoints: {
        700: { slidesPerView: 4 },
        1000: { slidesPerView: 6 },
      },
    });
  });
});

// Programs accordion: opening one school closes the other, which can push the
// opened heading above the screen, so bring it back into view.
document.addEventListener("click", function (e) {
  const summary = e.target.closest(".prog-item summary");
  if (!summary) return;
  setTimeout(function () {
    if (summary.getBoundingClientRect().top < 0) summary.parentElement.scrollIntoView();
  }, 0);
});

// On phones an open school pushes the other seven several screens down, so start closed.
if (window.matchMedia("(max-width: 576px)").matches) {
  document.querySelectorAll(".prog-item[open]").forEach(function (item) {
    item.open = false;
  });
}

// Application process: play the step animation once the steps scroll into view.
const processSection = document.getElementById("process");
if (processSection && "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  processSection.classList.add("animate");
  new IntersectionObserver(function (entries, observer) {
    if (entries[0].isIntersecting) {
      processSection.classList.add("in-view");
      observer.disconnect();
    }
  }, { threshold: 0.4 }).observe(processSection.querySelector(".process-steps"));
}
