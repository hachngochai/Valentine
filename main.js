
const container = document.getElementById("valentine-rain-layer");

for (let i = 0; i < 30; i++) {

  const heart = document.createElement("div");
  heart.className = "rain-heart-3d";

  heart.innerHTML = `
    <div class="ring-3d"></div>
    <div class="inner">
      <div class="regular">
        <div class="movable-part">
          <div class="left-wing"></div>
          <div class="right-wing"></div>
        </div>
      </div>
      <div class="reverse-layer">
        <div class="movable-part">
          <div class="left-wing"></div>
          <div class="right-wing"></div>
        </div>
      </div>
    </div>
  `;

  /* RANDOM 3D POSITION */
  const x = Math.random() * 1000 - 500;
  const z = Math.random() * 1600 - 800;
  heart.style.transform = `translateX(${x}px) translateZ(${z}px) scale(0.5)`;

  /* RANDOM DELAY */
  const delay = Math.random() * 5;

  heart.querySelector(".movable-part").style.animation =
    `bg-drop 5s ${delay}s linear infinite`;

  heart.querySelector(".ring-3d").style.animation =
    `bg-wave 5s ${delay + 3.8}s ease-out infinite`;

  heart.querySelector(".inner").style.animation =
    `bg-rotation ${Math.random()*3 + 2}s linear infinite`;

  container.appendChild(heart);
}

document.getElementById("gameButton").onclick = () => {
  window.location.href = "game.html";
};


document.getElementById("menuButton").onclick = () => {
  window.location.href = "cupid.html";
};

document.getElementById("slideButton").onclick = () => {
  window.location.href = "slide.html";
};