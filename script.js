document.addEventListener("DOMContentLoaded", () => {

  // ================= CAROUSEL =================
  const slides = document.querySelectorAll('.slide');
  const nextBtn = document.querySelector('.next');
  const prevBtn = document.querySelector('.prev');
  let index = 0;

  function updateSlides() {
    if (!slides.length) return;

    slides.forEach(slide => {
      slide.classList.remove('active', 'left', 'right');
    });

    slides[index].classList.add('active');

    const prevIndex = (index - 1 + slides.length) % slides.length;
    const nextIndex = (index + 1) % slides.length;

    slides[prevIndex].classList.add('left');
    slides[nextIndex].classList.add('right');
  }

  if (nextBtn && prevBtn && slides.length) {
    nextBtn.addEventListener('click', () => {
      index = (index + 1) % slides.length;
      updateSlides();
    });

    prevBtn.addEventListener('click', () => {
      index = (index - 1 + slides.length) % slides.length;
      updateSlides();
    });

    setInterval(() => {
      index = (index + 1) % slides.length;
      updateSlides();
    }, 5000);

    updateSlides();
  }


  // ================= NAVBAR =================
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }


  // ================= SEE MORE FADE =================
  const seeMoreBtn = document.querySelector(".see-more-btn");

  if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", function (e) {
      e.preventDefault();

      const href = this.getAttribute("href");
      document.body.classList.add("fade-out");

      setTimeout(() => {
        window.location.href = href;
      }, 500);
    });
  }


  // ================= SCROLL MEMORY =================
  const galleryKey = "galleryScroll";

  window.addEventListener("pagehide", () => {
    sessionStorage.setItem(galleryKey, window.scrollY);
  });

  window.addEventListener("pageshow", () => {
    const saved = sessionStorage.getItem(galleryKey);

    if (saved !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, parseInt(saved));
      });
    }
  });


  // ================= TESTIMONIAL AUTO SCROLL =================
  const carousel = document.querySelector('.testimonial-carousel');
  const track = document.querySelector('.testimonial-track');

  if (carousel && track) {

    track.innerHTML += track.innerHTML;

    let position = 0;
    const speed = 0.6;

    let isPaused = false;
    let isDragging = false;
    let startX = 0;

    const totalWidth = () => track.scrollWidth / 2;

    function animate() {
      if (!isPaused && !isDragging) {
        position += speed;

        if (position >= totalWidth()) {
          position = 0;
        }

        track.style.transform = `translateX(${-position}px)`;
      }

      requestAnimationFrame(animate);
    }

    animate();

    carousel.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX;
    });

    carousel.addEventListener('mousemove', (e) => {
      if (!isDragging) return;

      const move = e.pageX - startX;
      position -= move;
      startX = e.pageX;

      track.style.transform = `translateX(${-position}px)`;
    });

    carousel.addEventListener('mouseup', () => isDragging = false);
    carousel.addEventListener('mouseleave', () => isDragging = false);

    carousel.addEventListener('touchstart', (e) => {
      isPaused = true;
      startX = e.touches[0].pageX;
    });

    carousel.addEventListener('touchmove', (e) => {
      const move = e.touches[0].pageX - startX;
      position -= move;
      startX = e.touches[0].pageX;

      track.style.transform = `translateX(${-position}px)`;
    });

    carousel.addEventListener('touchend', () => {
      isPaused = false;
    });

    carousel.addEventListener('mouseenter', () => isPaused = true);
    carousel.addEventListener('mouseleave', () => isPaused = false);
  }


  // ================= FADE IN SCROLL =================
  const fadeElements = document.querySelectorAll('.fade-up');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, {
    threshold: 0.15
  });

  fadeElements.forEach(el => observer.observe(el));


  // ================= LIGHTBOX + ZOOM (FIXED CLEAN VERSION) =================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const galleryImages = document.querySelectorAll(".gallery-img");

  if (lightbox && lightboxImg) {

    let currentIndex = 0;

    function openLightbox(index) {
      currentIndex = index;
      lightboxImg.src = galleryImages[index].src;

      document.body.style.overflow = "hidden";
      lightbox.classList.add("active");
    }

    function closeLightbox() {
      lightbox.classList.remove("active");
      lightboxImg.src = "";
      document.body.style.overflow = "";
    }

    galleryImages.forEach((img, i) => {
      img.addEventListener("click", () => openLightbox(i));
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

});