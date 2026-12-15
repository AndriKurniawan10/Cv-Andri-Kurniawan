const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal sections as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Accessible image gallery lightbox.
const galleries = {
  certificates: [
    ["img/sertif1.jpg", "Sertifikat 1"],
    ["img/sertif2.jpg", "Sertifikat 2"],
    ["img/sertif3.jpg", "Sertifikat 3"],
    ["img/sertif4.jpg", "Sertifikat 4"],
    ["img/sertif7.jpg", "Sertifikat 7"],
    ["img/sertif6.jpg", "Sertifikat 6"]
  ],
  projects: [
    ["img/login.png", "Login aplikasi"],
    ["img/dash.png", "Dashboard aplikasi"],
    ["img/cety.jpg", "Dokumentasi cetak"],
    ["img/hasilt.png", "Hasil aplikasi"],
    ["img/tamdat.png", "Tambah data"],
    ["img/input.png", "Input data"]
  ]
};

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let activeGallery = [];
let activeIndex = 0;

function showImage(index) {
  if (!activeGallery.length) return;
  activeIndex = (index + activeGallery.length) % activeGallery.length;
  const [src, caption] = activeGallery[activeIndex];
  lightboxImage.src = src;
  lightboxImage.alt = caption;
  lightboxCaption.textContent = `${caption} · ${activeIndex + 1}/${activeGallery.length}`;
}

function openGallery(name, index = 0) {
  activeGallery = galleries[name] || [];
  if (!activeGallery.length) return;
  showImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lightboxImage.src = "";
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    openGallery(button.dataset.gallery, Number(button.dataset.index || 0));
  });
});

document.getElementById("lightboxClose").addEventListener("click", closeGallery);
document.getElementById("lightboxPrev").addEventListener("click", () => showImage(activeIndex - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showImage(activeIndex + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeGallery();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") showImage(activeIndex - 1);
  if (event.key === "ArrowRight") showImage(activeIndex + 1);
});
