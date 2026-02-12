"use strict";

var container = document.getElementById("valentine-rain-layer");

for (var i = 0; i < 30; i++) {
  var heart = document.createElement("div");
  heart.className = "rain-heart-3d";
  heart.innerHTML = "\n    <div class=\"ring-3d\"></div>\n    <div class=\"inner\">\n      <div class=\"regular\">\n        <div class=\"movable-part\">\n          <div class=\"left-wing\"></div>\n          <div class=\"right-wing\"></div>\n        </div>\n      </div>\n      <div class=\"reverse-layer\">\n        <div class=\"movable-part\">\n          <div class=\"left-wing\"></div>\n          <div class=\"right-wing\"></div>\n        </div>\n      </div>\n    </div>\n  ";
  /* RANDOM 3D POSITION */

  var x = Math.random() * 1000 - 500;
  var z = Math.random() * 1600 - 800;
  heart.style.transform = "translateX(".concat(x, "px) translateZ(").concat(z, "px) scale(0.5)");
  /* RANDOM DELAY */

  var delay = Math.random() * 5;
  heart.querySelector(".movable-part").style.animation = "bg-drop 5s ".concat(delay, "s linear infinite");
  heart.querySelector(".ring-3d").style.animation = "bg-wave 5s ".concat(delay + 3.8, "s ease-out infinite");
  heart.querySelector(".inner").style.animation = "bg-rotation ".concat(Math.random() * 3 + 2, "s linear infinite");
  container.appendChild(heart);
}

document.getElementById("gameButton").onclick = function () {
  window.location.href = "game.html";
};

document.getElementById("menuButton").onclick = function () {
  window.location.href = "cupid.html";
};

document.getElementById("slideButton").onclick = function () {
  window.location.href = "slide.html";
};
//# sourceMappingURL=main.dev.js.map
