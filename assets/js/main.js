/* AmCham Algeria — interactions */
document.addEventListener("DOMContentLoaded", () => {
  // Menu mobile
  const burger = document.querySelector(".burger");
  const navWrap = document.querySelector(".nav-wrap");
  if (burger && navWrap) {
    burger.addEventListener("click", () => {
      const open = navWrap.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
  }

  // Apparition au scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Sliders (posts sociaux, équipe)
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const track = slider.querySelector("[data-track]");
    const items = track ? Array.from(track.children) : [];
    let index = 0;
    const go = (dir) => {
      if (!items.length) return;
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      const step = items[0].getBoundingClientRect().width + gap;
      const viewport = track.parentElement.getBoundingClientRect().width;
      const maxIndex = Math.max(0, Math.ceil((items.length * step - gap - viewport) / step));
      index = (index + dir + maxIndex + 1) % (maxIndex + 1);
      track.style.transform = `translateX(${-index * step}px)`;
    };
    slider.querySelectorAll("[data-prev]").forEach((b) => b.addEventListener("click", () => go(-1)));
    slider.querySelectorAll("[data-next]").forEach((b) => b.addEventListener("click", () => go(1)));
    window.addEventListener("resize", () => { index = 0; track.style.transform = ""; });
  });

  // Hero diaporama (page News)
  document.querySelectorAll("[data-hero-slides]").forEach((hero) => {
    const imgs = hero.dataset.heroSlides.split(",");
    const bg = hero.querySelector(".hero__bg");
    let i = 0;
    const show = (d) => { i = (i + d + imgs.length) % imgs.length; bg.src = imgs[i]; };
    hero.querySelector("[data-prev]")?.addEventListener("click", () => show(-1));
    hero.querySelector("[data-next]")?.addEventListener("click", () => show(1));
  });

  // Modal vidéo
  const modal = document.querySelector(".modal");
  document.querySelectorAll("[data-video]").forEach((btn) =>
    btn.addEventListener("click", (e) => { e.preventDefault(); modal?.classList.add("open"); })
  );
  modal?.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("modal__close")) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") modal?.classList.remove("open"); });

  // Formulaires (démo côté client — à brancher sur un backend)
  document.querySelectorAll("form[data-demo]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const ok = form.querySelector(".form-success");
      ok?.classList.add("show");
      form.reset();
      setTimeout(() => ok?.classList.remove("show"), 6000);
    });
  });
});
