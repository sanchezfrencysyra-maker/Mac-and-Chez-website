document.addEventListener("DOMContentLoaded", () => {

  const enterBtn = document.getElementById("enter-btn");
  const intro = document.getElementById("intro");
  const mainContent = document.getElementById("main-content");

  if (enterBtn && intro && mainContent) {
    enterBtn.addEventListener("click", () => {
      intro.style.transition = "opacity 0.8s ease";
      intro.style.opacity = "0";
      setTimeout(() => {
        intro.style.display = "none";
        mainContent.classList.remove("hidden-content");
        setTimeout(() => {
          mainContent.style.opacity = "1";
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 20);
      }, 800);
    });
  }

  document.querySelectorAll("nav a").forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if(!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  function initCarouselById(id) {
    const container = document.getElementById(id);
    if (!container) return;

    const slider = container.querySelector(".image-slider");
    if(!slider) return;
    const slides = Array.from(slider.children);
    const prev = container.querySelector(".prev-btn");
    const next = container.querySelector(".next-btn");
    const dotsContainer = container.querySelector(".dots-container");

    let index = 0;
    const total = slides.length;

    if (dotsContainer) {
      dotsContainer.innerHTML = "";
      for (let i = 0; i < total; i++) {
        const dot = document.createElement("button");
        dot.classList.add("dot");
        if (i === 0) dot.classList.add("active");
        dot.addEventListener("click", () => goTo(i));
        dotsContainer.appendChild(dot);
      }
    }

    function update() {
      slider.style.transform = `translateX(-${index * 100}%)`;
      const dots = dotsContainer ? dotsContainer.querySelectorAll(".dot") : [];
      dots.forEach(d => d.classList.remove("active"));
      if (dots[index]) dots[index].classList.add("active");
    }

    function goTo(i) {
      index = (i + total) % total;
      update();
    }

    if (next) next.addEventListener("click", () => goTo(index + 1));
    if (prev) prev.addEventListener("click", () => goTo(index - 1));

    let startX = 0;
    let isDown = false;
    slider.addEventListener("touchstart", e => { startX = e.touches[0].clientX; isDown = true; });
    slider.addEventListener("touchmove", e => { if(!isDown) return; const moveX = e.touches[0].clientX; const diff = startX - moveX; if (Math.abs(diff) > 50) { if (diff > 0) goTo(index + 1); else goTo(index - 1); isDown = false; } });
    slider.addEventListener("touchend", () => isDown = false);
      
    container.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
    });

    // hide nav if single slide
    if (total <= 1) {
      if (prev) prev.style.display = "none";
      if (next) next.style.display = "none";
      if (dotsContainer) dotsContainer.style.display = "none";
    }

    window.addEventListener("resize", update);
    update();
  }
  const carouselIds = [
    "about-carousel",
    "frency-hobbies-carousel",
    "mac-hobbies-carousel",
    "frency-pets-carousel",
    "mac-crochet-funfact-carousel",
    "together-carousel"
  ];
  carouselIds.forEach(id => initCarouselById(id));
});
