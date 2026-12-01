// =========================================
// CONFIGURACIÓN
// =========================================
// En `false` respeta las fechas reales de Diciembre 2026.
// Si quieres probar abrir cualquier día antes de tiempo, cámbialo temporalmente a `true`.
const TEST_MODE = false;
const TARGET_YEAR = 2026;
const TARGET_MONTH = 11; // En JS, 11 = Diciembre (0 = Enero)

const STORAGE_KEY = "calendario_adviento_abiertos_2026";

// Referencias del DOM
const gridEl = document.getElementById("calendar-grid");
const progressTextEl = document.getElementById("progress-text");
const progressFillEl = document.getElementById("progress-fill");

const modalOverlay = document.getElementById("modal-overlay");
const modalCloseBtn = document.getElementById("modal-close");
const modalDayEl = document.getElementById("modal-day");
const modalTitleEl = document.getElementById("modal-title");
const modalBodyEl = document.getElementById("modal-body");
const toastEl = document.getElementById("toast");
const resetBtn = document.getElementById("reset-progress");

let toastTimeout;

// =========================================
// ESTADO Y FECHAS
// =========================================
function getOpenedDays() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function markDayAsOpened(dayNumber) {
  const opened = getOpenedDays();
  if (!opened.includes(dayNumber)) {
    opened.push(dayNumber);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(opened));
  }
}

function isDayUnlocked(dayNumber) {
  if (TEST_MODE) return true;

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const currentDay = now.getDate();

  if (year > TARGET_YEAR) return true;
  if (year < TARGET_YEAR) return false;

  if (month > TARGET_MONTH) return true;
  if (month < TARGET_MONTH) return false;

  return currentDay >= dayNumber;
}

// =========================================
// RENDERIZADO
// =========================================
function updateProgress() {
  const openedCount = getOpenedDays().length;
  const totalDays = ADVENT_DAYS.length;
  const percentage = Math.round((openedCount / totalDays) * 100);

  progressTextEl.textContent = `${openedCount} / ${totalDays} abiertos`;
  progressFillEl.style.width = `${percentage}%`;
}

function renderCalendar() {
  gridEl.innerHTML = "";
  const openedDays = getOpenedDays();

  ADVENT_DAYS.forEach((item) => {
    const unlocked = isDayUnlocked(item.day);
    const isOpened = openedDays.includes(item.day);

    const card = document.createElement("button");
    card.type = "button";
    card.className = "day-card";
    card.setAttribute("aria-label", `Día ${item.day}`);

    let statusLabel = "Bloqueado";
    if (!unlocked) {
      card.classList.add("locked");
      statusLabel = "🔒 Próximamente";
    } else if (isOpened) {
      card.classList.add("opened");
      statusLabel = "✓ Abierto";
    } else {
      card.classList.add("unlocked");
      statusLabel = "✨ Abrir";
    }

    card.innerHTML = `
      <span class="day-number">${item.day}</span>
      <span class="day-status">${statusLabel}</span>
    `;

    card.addEventListener("click", () => handleCardClick(item, card));
    gridEl.appendChild(card);
  });

  updateProgress();
}

function handleCardClick(item, cardElement) {
  if (!isDayUnlocked(item.day)) {
    cardElement.classList.remove("shake");
    void cardElement.offsetWidth; // Reinicia animación
    cardElement.classList.add("shake");
    showToast(`¡Calma! El día ${item.day} se desbloquea el ${item.day} de diciembre.`);
    return;
  }

  markDayAsOpened(item.day);
  openModal(item);
  renderCalendar();
}

// =========================================
// MODAL Y TOAST
// =========================================
function openModal(item) {
  modalDayEl.textContent = `Día ${item.day} de Diciembre`;
  modalTitleEl.textContent = item.title;

  let bodyHtml = "";

  if (item.image && item.image.trim() !== "") {
    bodyHtml += `<img src="${item.image}" alt="Sorpresa del día ${item.day}">`;
  }

  if (item.message && item.message.trim() !== "") {
    bodyHtml += `<p class="modal-message">${item.message}</p>`;
  }

  if (item.coupon && item.coupon.trim() !== "") {
    bodyHtml += `
      <div class="coupon-box">
        <span class="coupon-label">Cupón especial</span>
        <div class="coupon-text">${item.coupon}</div>
      </div>
    `;
  }

  if (item.link && item.link.trim() !== "") {
    bodyHtml += `
      <a href="${item.link}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">
        Abrir detalle especial ↗
      </a>
    `;
  }

  modalBodyEl.innerHTML = bodyHtml;
  modalOverlay.classList.add("active");
  modalOverlay.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalOverlay.classList.remove("active");
  modalOverlay.setAttribute("aria-hidden", "true");
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2800);
}

modalCloseBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
    closeModal();
  }
});

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (confirm("¿Seguro que quieres volver a cerrar todas las casillas?")) {
      localStorage.removeItem(STORAGE_KEY);
      renderCalendar();
      showToast("Casillas reiniciadas ✨");
    }
  });
}

// =========================================
// NIEVE SUAVE EN CANVAS
// =========================================
function initSnow() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.4 + 0.8,
    speedY: Math.random() * 0.9 + 0.35,
    speedX: (Math.random() - 0.5) * 0.5,
    opacity: Math.random() * 0.55 + 0.2
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);

    flakes.forEach((f) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX;

      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    });

    requestAnimationFrame(draw);
  }

  draw();
}

// Iniciar aplicación
initSnow();
renderCalendar();

// =========================================
// RECORDATORIO PREVIO: CORAZON -> HISTORIA -> CALENDARIO
// =========================================
const heartStage = document.getElementById("heart-stage");
const storyStage = document.getElementById("story-stage");
const calendarView = document.getElementById("calendar-view");

const fillHeartBtn = document.getElementById("fill-heart-btn");
const heartFillRect = document.getElementById("heart-fill-rect");
const heartPercentEl = document.getElementById("heart-percent");
const goToStoryBtn = document.getElementById("go-to-story-btn");
const openCalendarBtn = document.getElementById("open-calendar-btn");

let heartProgress = 0;
const HEART_STEP = 20;

function initScrollReveal() {
    const items = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
        items.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  items.forEach((el) => observer.observe(el));
}

if (fillHeartBtn && heartFillRect && heartPercentEl) {
  fillHeartBtn.addEventListener("click", () => {
    if (heartProgress >= 100) return;

    heartProgress = Math.min(100, heartProgress + HEART_STEP);
    // El rectángulo del SVG mide 100 de alto: y=100 es vacío, y=0 es lleno
    const newY = 100 - heartProgress;
    heartFillRect.setAttribute("y", newY);
    heartPercentEl.textContent = `${heartProgress}%`;

    if (heartProgress === 100 && goToStoryBtn) {
      goToStoryBtn.classList.remove("is-hidden");
    }
  });
}

if (goToStoryBtn && heartStage && storyStage) {
  goToStoryBtn.addEventListener("click", () => {
    heartStage.classList.add("is-hidden");
    storyStage.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    initScrollReveal();
  });
}

if (openCalendarBtn && storyStage && calendarView) {
  openCalendarBtn.addEventListener("click", () => {
    storyStage.classList.add("is-hidden");
    calendarView.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// =========================================
// CARTAS AL ESPICHAR LOS CAPÍTULOS DEL PORTAFOLIO
// =========================================
const STORY_CHAPTERS = {
  1: {
    tag: "Capítulo 01 • Carta",
    title: "Cuando empezó todo",
    letter:
      "Mi amor, ¿te acuerdas de cómo comenzó todo? Porque yo sí, clarito jejeje. Me acuerdo que ese día yo ni quería salir de mi casa, hasta que llegó Miguel a buscarme y me convenció de ir al coliseo. Antes de entrar me dijo que había entreno de voleibol, entramos y pum, te vi ahí entrenando. Fue amor a primera vista: de una le dije a Miguel que tú tenías que ser mi novia. A mi me pareció súper extraño que yo quisiera algo contigo, porque antes de eso yo me había prometido no volver a enamorarme. No sé si fue Diosito el que te puso en mi camino y nos hizo el proceso un poquito retador, porque tú sabes cómo es Él cuando une a dos personas que valen la pena. Y mira, amor mío, quién lo iba a pensar: ya casi dos años y cuatro meses juntos, y ya viene nuestro tercer diciembre. Te amo."
  },
  2: {
    tag: "Capítulo 02 • Carta",
    title: "Risas y momentos especiales",
    letter:
      "Amor mío, me acuerdo de todas las risas y de cada recuerdo que hemos construido juntos, y aquí van los que siempre llevo presentes: el besito que te robé justo cuando te estabas subiendo al bus; la vez que quedamos y me puse a jugar un partidito y tú te pusiste toda bravita; y esa vez en el centro comercial que hicimos algo que no era apropiado en ese sitio y que cuando salimos del centro comercial nos reímos mucho. Quiero que sepas que cada recuerdo contigo es súper especial porque está lleno de amor, de sonrisas y hasta de esos momentos de nervios o penas, como cuando te pedí que fueras mi novia y te llevé una cartica, un Burbujet y creo que unas gomitas. Todo contigo se queda guardado en mi corazón te adoro mi reina hermosa."
  },
  3: {
    tag: "Capítulo 03 • Carta",
    title: "Lo que hemos construido juntos",
    letter:
      "Mi reina hermosa, todo lo que hemos logrado es un montón. Mira cómo el 4 de diciembre nos lograremos graduarnos, mi amor, y eso que en algún momento los dos habíamos perdido un poco la fe. Hemos superado y construido tantas cosas juntos, y gracias a ti yo soy mejor persona, quiero salir adelante y sueño con tener una familia re bonita a tu lado. Lo único que me queda por decirte es gracias, gracias por llegar a mi vida, mi reina hermosa. Te adoro con el alma; si tú no estuvieras, no sé qué sería de mí. Eres la mejor, eres mi motivación, mi luz cuando todo se pone oscuro y mi calma cuando el estrés me supera. Para no alargarlo más: eres mi todo, amor mío, te adoro muchísimo, eres mi vida entera. Tú y yo hasta el final, ¿te acuerdas? EQUIPO: Carreño Jiménez. Te amo, nunca te vayas de mi vida."
  }
};

const chapterButtons = document.querySelectorAll(".portfolio-item[data-chapter]");

chapterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const chapterId = btn.getAttribute("data-chapter");
    const chapterData = STORY_CHAPTERS[chapterId];
    if (!chapterData) return;

    modalDayEl.textContent = chapterData.tag;
    modalTitleEl.textContent = chapterData.title;
    modalBodyEl.innerHTML = `<p class="modal-message">${chapterData.letter}</p>`;

    modalOverlay.classList.add("active");
    modalOverlay.setAttribute("aria-hidden", "false");
  });
});

// =========================================
// GALERÍA DE FOTOS AL ESPICHAR LOS BOTONES
// =========================================
const PHOTO_ALBUMS = {
  comienzo: {
    tag: "Álbum • El comienzo",
    title: "Nuestras primeras fotos juntos",
    note: "Así empezó todo, con los primeros días conociéndonos y construyendo este camino.",
    photos: [
      { src: "img/inicio1.jpeg", caption: "Primeros momentos juntos" },
      { src: "img/inicio2.jpeg", caption: "Cuando todo comenzaba" },
      { src: "img/inicio3.jpeg", caption: "Sin imaginar todo lo que íbamos a vivir" },
      { src: "img/inicio4.jpeg", caption: "Cuando dos personas encontrando su lugar" },
      { src: "img/inicio5.jpeg", caption: "Y ahí íbamos, sin saber lo mucho que nos íbamos a querer" },
      { src: "img/inicio6.jpeg", caption: "Un pedacito de cuando recién nos íbamos conociendo" },
      { src: "img/inicio7.jpeg", caption: "Pequeños instantes que guardé como un tesoro" },
      { src: "img/inicio8.jpeg", caption: "Una foto que cuenta lo que las palabras a veces no alcanzan" },
    ]
  },
  recuerdos: {
    tag: "Álbum • Primeros recuerdos",
    title: "Fotos que guardo con cariño",
    note: "Momentos sencillos que se quedaron guardados desde el principio.",
    photos: [
      { src: "img/recuerdo1.jpeg", caption: "Un día especial" },
      { src: "img/recuerdo2.jpeg", caption: "Risas que no se olvidan" },
      { src: "img/recuerdo3.jpeg", caption: "Contigo todo brilla" },
      { src: "img/recuerdo4.jpeg", caption: "Mi lugar favorito siempre es contigo" },
      { src: "img/recuerdo5.jpeg", caption: "Instantes que me hacen agradecer tenerte" },
      { src: "img/recuerdo6.jpeg", caption: "La calma más linda en medio de mis días" },
      { src: "img/recuerdo7.jpeg", caption: "Huellas bonitas de todo lo que hemos caminado" },
      { src: "img/recuerdo8.jpeg", caption: "Donde el tiempo se detiene y solo importamos tú y yo" }
    ]
  }
};

const albumButtons = document.querySelectorAll(".gallery-trigger-btn[data-album]");

albumButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const albumKey = btn.getAttribute("data-album");
    const album = PHOTO_ALBUMS[albumKey];
    if (!album) return;

    const photosHtml = album.photos
      .map(
        (p) => `
          <figure class="modal-photo-card">
            <img src="${p.src}" alt="${p.caption}" onerror="this.closest('figure').style.display='none'">
            <figcaption>${p.caption}</figcaption>
          </figure>
        `
      )
      .join("");

    modalDayEl.textContent = album.tag;
    modalTitleEl.textContent = album.title;
    modalBodyEl.innerHTML = `
      <p class="modal-message">${album.note}</p>
      <div class="modal-photo-grid">${photosHtml}</div>
    `;

    modalOverlay.classList.add("active");
    modalOverlay.setAttribute("aria-hidden", "false");
  });
});

const backToStartBtn = document.getElementById("back-to-start");

if (backToStartBtn) {
  backToStartBtn.addEventListener("click", () => {
    calendarView.classList.add("is-hidden");
    storyStage.classList.remove("is-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}