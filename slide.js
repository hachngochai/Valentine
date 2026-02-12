const items = document.querySelectorAll(".carousel-item");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

items.forEach(img => {
  img.addEventListener("click", () => {
    lightbox.classList.add("active");
    lightboxImg.src = img.src;
  });
});

lightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

const music = document.getElementById("bgMusic");
const toggle = document.getElementById("musicToggle");

// bật nhạc khi người dùng click lần đầu
document.addEventListener("click", () => {
  if (music.paused) {
    music.volume = 0.5;
    music.play();
  }
}, { once: true });

toggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (music.paused) {
    music.play();
    toggle.textContent = "🔊";
  } else {
    music.pause();
    toggle.textContent = "🔈";
  }
});