/**
 * Decoración romántica compartida:
 * - Onda superior satinada rosa/marfil
 * - Guirnalda superior de luces cálidas (champán, rosa, rubí, perla)
 * - Lluvia continua y suave de corazones y destellos
 * - Textura ambiental sutil y toast elegante
 */
(function () {
  function initDecor() {
    if (document.body.dataset.noAmbient === "true") return;

    // 1. Estrellas / brillo ambiental sutil
    if (!document.querySelector(".ambient-grain")) {
      const grain = document.createElement("div");
      grain.className = "ambient-grain";
      grain.setAttribute("aria-hidden", "true");
      document.body.prepend(grain);
    }

    // 2. Lluvia suave de corazones y destellos
    if (!document.querySelector(".hearts-fall")) {
      const fall = document.createElement("div");
      fall.className = "hearts-fall";
      fall.setAttribute("aria-hidden", "true");
      const glyphs = ["❤", "♥", "✦", "♡", "❤", "♥"];
      const tones = ["tone-rose", "tone-pink", "tone-gold", "tone-pearl"];
      let html = "";
      for (let i = 1; i <= 18; i++) {
        const g = glyphs[i % glyphs.length];
        const t = tones[i % tones.length];
        html += `<span class="h-particle hp${i} ${t}">${g}</span>`;
      }
      fall.innerHTML = html;
      document.body.prepend(fall);
    }

    // 3. Guirnalda superior de luces cálidas
    if (!document.querySelector(".fairy-lights")) {
      const lights = document.createElement("ul");
      lights.className = "fairy-lights";
      lights.setAttribute("aria-hidden", "true");
      const colors = ["rose", "gold", "pink", "pearl"];
      let bulbs = "";
      for (let i = 0; i < 18; i++) {
        bulbs += `<li class="bulb ${colors[i % colors.length]}"></li>`;
      }
      lights.innerHTML = bulbs;
      document.body.prepend(lights);
    }

    // 4. Onda superior decorativa (rosa suave + marfil)
    if (!document.querySelector(".top-romantic-wave")) {
      const wave = document.createElement("div");
      wave.className = "top-romantic-wave";
      wave.setAttribute("aria-hidden", "true");
      wave.innerHTML = `
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path fill="#f2b8c9" d="M0,0 L1440,0 L1440,50 C1370,84 1310,30 1220,56 C1130,82 1050,92 950,50 C860,18 780,74 670,68 C560,60 490,18 390,54 C290,90 180,70 90,36 C40,20 15,50 0,44 Z"></path>
          <path fill="#fdf3ef" d="M0,0 L1440,0 L1440,36 C1375,68 1315,18 1225,42 C1135,66 1055,78 955,38 C865,10 785,60 675,52 C565,46 495,10 395,40 C295,74 185,56 95,24 C45,10 20,36 0,32 Z"></path>
        </svg>`;
      document.body.prepend(wave);
    }
  }

  window.showToast = function (message) {
    let toast = document.getElementById("global-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "global-toast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  };

  document.addEventListener("DOMContentLoaded", initDecor);
})();
