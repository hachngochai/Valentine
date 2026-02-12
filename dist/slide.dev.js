"use strict";

var items = document.querySelectorAll(".carousel-item");
var lightbox = document.getElementById("lightbox");
var lightboxImg = document.getElementById("lightboxImg");
items.forEach(function (img) {
  img.addEventListener("click", function () {
    lightbox.classList.add("active");
    lightboxImg.src = img.src;
  });
});
lightbox.addEventListener("click", function () {
  lightbox.classList.remove("active");
});
var music = document.getElementById("bgMusic");
var toggle = document.getElementById("musicToggle"); // bật nhạc khi người dùng click lần đầu

document.addEventListener("click", function () {
  if (music.paused) {
    music.volume = 0.5;
    music.play();
  }
}, {
  once: true
});
toggle.addEventListener("click", function (e) {
  e.stopPropagation();

  if (music.paused) {
    music.play();
    toggle.textContent = "🔊";
  } else {
    music.pause();
    toggle.textContent = "🔈";
  }
});
//# sourceMappingURL=slide.dev.js.map
