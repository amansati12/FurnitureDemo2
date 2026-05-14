window.addEventListener("load", () => document.body.classList.add("ready"));

document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) AOS.init({ duration: 850, once: true, offset: 90 });

  const nav = document.querySelector(".neo-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const navPanel = document.querySelector(".nav-panel");
  const topButton = document.querySelector(".to-top");

  menuToggle?.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navPanel?.classList.toggle("open");
  });

  navPanel?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle?.classList.remove("open");
      navPanel.classList.remove("open");
    });
  });

  const onScroll = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 24);
    topButton?.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll);
  onScroll();
  topButton?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const slides = [...document.querySelectorAll(".hero-bg")];
  const dots = [...document.querySelectorAll("[data-hero]")];
  let active = 0;
  let heroTimer;
  const showSlide = index => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === active));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
  };
  const startSlides = () => {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showSlide(active + 1), 5200);
  };
  if (slides.length) {
    dots.forEach(dot => dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.hero));
      startSlides();
    }));
    startSlides();
  }

  const board = document.querySelector(".material-board");
  const label = document.querySelector(".board-label strong");
  const paletteData = {
    warm: { label: "Warm Luxe", colors: ["#5c321f", "#efe2cf", "#272624", "#d5a857"] },
    noir: { label: "Noir Stone", colors: ["#111111", "#5d6460", "#2b2d2b", "#b99b64"] },
    sage: { label: "Sage Clay", colors: ["#536b5a", "#d8c9ad", "#884d41", "#d2a35b"] }
  };
  document.querySelectorAll(".palette").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".palette").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const selected = paletteData[button.dataset.palette];
      if (!selected || !board) return;
      const swatches = board.querySelectorAll(".swatch");
      swatches.forEach((swatch, index) => {
        swatch.style.background = `linear-gradient(135deg, ${selected.colors[index]}, ${selected.colors[(index + 1) % selected.colors.length]})`;
      });
      if (label) label.textContent = selected.label;
    });
  });

  document.querySelectorAll(".room-card, .product").forEach(card => {
    card.addEventListener("mousemove", event => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 8;
      const y = ((event.clientY - rect.top) / rect.height - .5) * -8;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll("form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const button = form.querySelector("button");
      if (!button) return;
      const original = button.textContent;
      button.textContent = "Request Sent";
      setTimeout(() => button.textContent = original, 2200);
    });
  });

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".shop-card").forEach(card => {
        card.style.display = filter === "all" || card.dataset.kind === filter ? "" : "none";
      });
      if (window.AOS) AOS.refresh();
    });
  });

  const productMain = document.querySelector("#productMain");
  document.querySelectorAll(".thumb-row img").forEach(image => {
    image.addEventListener("click", () => {
      document.querySelectorAll(".thumb-row img").forEach(item => item.classList.remove("active"));
      image.classList.add("active");
      if (productMain) productMain.src = image.src.replace("w=500", "w=1200");
    });
  });

  if (document.querySelector(".productSwiper")) {
    new Swiper(".productSwiper", {
      slidesPerView: 1.12,
      spaceBetween: 22,
      grabCursor: true,
      pagination: { el: ".swiper-pagination", clickable: true },
      breakpoints: {
        768: { slidesPerView: 2.2 },
        1100: { slidesPerView: 3.25 }
      }
    });
  }
});
