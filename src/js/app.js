(() => {
  const cards = Array.isArray(window.CARDS) ? window.CARDS : [];
  const stats = { rating: 50, treasury: 50, security: 50, people: 50 };

  const DEPUTY_FILES = [
    "q1.jpg",
    "q2.jpg",
    "q3.jpg",
    "q4.jpg",
    "q5.jpg",
    "q6.jpg",
    "q7.jpg"
  ];

  const STAT_LABELS = {
    rating: "Рейтинг",
    treasury: "Казна",
    security: "Безопасность",
    people: "Народ"
  };

  let day = 1;
  let index = 0;
  let gameOver = false;
  let lastDeputyFile = "";

  let startX = 0;
  let currentX = 0;
  let dragging = false;

  const el = {
    rating: document.getElementById("stat-rating"),
    treasury: document.getElementById("stat-treasury"),
    security: document.getElementById("stat-security"),
    people: document.getElementById("stat-people"),
    day: document.getElementById("day-counter"),
    card: document.getElementById("card"),
    badgeLeft: document.getElementById("badge-left"),
    badgeRight: document.getElementById("badge-right"),
    image: document.getElementById("card-image"),
    role: document.getElementById("card-role"),
    text: document.getElementById("card-text"),
    btnLeft: document.getElementById("btn-left"),
    btnRight: document.getElementById("btn-right")
  };

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function applyStatLabels() {
    for (const key of ["rating", "treasury", "security", "people"]) {
      const bar = el[key];
      const label = STAT_LABELS[key];
      if (!bar) continue;

      const wrap = bar.closest(".stat, .stat-item, .meter, .hud-item") || bar.parentElement;
      if (!wrap) continue;

      const titleEl = wrap.querySelector(".stat-label, .stat-name, .label, .title, span, p, small");
      if (titleEl && !titleEl.contains(bar)) {
        titleEl.textContent = label;
        continue;
      }

      for (const node of wrap.childNodes) {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = label;
          break;
        }
      }
    }
  }

  function pickDeputyFile() {
    const pool = DEPUTY_FILES.filter((f) => f !== lastDeputyFile);
    const list = pool.length ? pool : DEPUTY_FILES;
    const picked = list[Math.floor(Math.random() * list.length)];
    lastDeputyFile = picked;
    return picked;
  }

  function setRandomDeputyImage() {
    if (!el.image) return;
    const file = pickDeputyFile();
    const candidates = [
      `deputies/${file}`,
      `./deputies/${file}`,
      `../deputies/${file}`
    ];
    let attempt = 0;

    el.image.onerror = () => {
      attempt += 1;
      if (attempt < candidates.length) {
        el.image.src = candidates[attempt];
      } else {
        el.image.onerror = null;
        el.image.style.display = "none";
      }
    };

    el.image.style.display = "";
    el.image.src = candidates[0];
  }

  function renderStats() {
    for (const key of ["rating", "treasury", "security", "people"]) {
      const val = stats[key];
      const bar = el[key];
      bar.style.width = `${val}%`;
      if (val <= 20 || val >= 85) {
        bar.style.background = "#ef4444";
      } else if (val <= 35) {
        bar.style.background = "#f59e0b";
      } else {
        bar.style.background = "#22c55e";
      }
    }
    applyStatLabels();
    el.day.textContent = `День ${day}`;
  }

  function renderCard() {
    if (!cards.length) {
      el.role.textContent = "Ошибка";
      el.text.textContent = "Карточки не найдены.";
      return;
    }

    const card = cards[index % cards.length];
    setRandomDeputyImage();
    el.role.textContent = card.role;
    el.text.textContent = card.text;
    el.badgeLeft.textContent = card.left.label;
    el.badgeRight.textContent = card.right.label;
    el.btnLeft.textContent = `← ${card.left.label}`;
    el.btnRight.textContent = `${card.right.label} →`;

    el.card.style.transform = "";
    el.card.style.opacity = "1";
    el.badgeLeft.style.opacity = "0";
    el.badgeRight.style.opacity = "0";
  }

  function checkEndgame() {
    const reasons = {
      rating: ["Импичмент за нулевой рейтинг.", "Культ личности вышел из-под контроля."],
      treasury: ["Казна пуста — даже на печать не хватило.", "Инфляция съела всё, включая шкалу."],
      security: ["Охрана ушла в отпуск в полном составе.", "Силовики устроили перестановку кабинетов."],
      people: ["Народ устроил флешмоб на главной площади.", "Граждане устали кивать и выключили свет."]
    };

    for (const key of Object.keys(reasons)) {
      if (stats[key] <= 0) return reasons[key][0];
      if (stats[key] >= 100) return reasons[key][1];
    }
    return null;
  }

  function restartGame() {
    stats.rating = 50;
    stats.treasury = 50;
    stats.security = 50;
    stats.people = 50;
    day = 1;
    index = 0;
    gameOver = false;
    el.btnLeft.style.display = "";
    el.btnRight.style.display = "";
    renderStats();
    renderCard();
  }

  function showGameOver(reason) {
    gameOver = true;
    el.role.textContent = `Конец срока • День ${day}`;
    el.text.textContent = `${reason} Нажми «Ещё раз», чтобы начать заново.`;
    el.badgeLeft.style.opacity = "0";
    el.badgeRight.style.opacity = "0";
    el.btnLeft.textContent = "Ещё раз";
    el.btnRight.textContent = "Ещё раз";
    el.btnLeft.onclick = restartGame;
    el.btnRight.onclick = restartGame;
  }

  function choose(dir) {
    if (gameOver || !cards.length) return;
    const card = cards[index % cards.length];
    const side = dir === "left" ? card.left : card.right;
    const fx = side.effects || {};

    for (const key of ["rating", "treasury", "security", "people"]) {
      stats[key] = clamp(stats[key] + (fx[key] || 0), 0, 100);
    }

    day += 1;
    index += 1;
    renderStats();

    const endReason = checkEndgame();
    if (endReason) {
      showGameOver(endReason);
      return;
    }

    el.btnLeft.onclick = () => choose("left");
    el.btnRight.onclick = () => choose("right");
    renderCard();
  }

  function updateDrag(dx) {
    const rot = dx * 0.06;
    el.card.style.transform = `translateX(${dx}px) rotate(${rot}deg)`;
    const ratio = clamp(Math.abs(dx) / 110, 0, 1);
    if (dx < 0) {
      el.badgeLeft.style.opacity = String(ratio);
      el.badgeRight.style.opacity = "0";
    } else {
      el.badgeRight.style.opacity = String(ratio);
      el.badgeLeft.style.opacity = "0";
    }
  }

  el.card.addEventListener("pointerdown", (e) => {
    if (gameOver) return;
    dragging = true;
    startX = e.clientX;
    currentX = 0;
    el.card.classList.add("dragging");
    el.card.setPointerCapture(e.pointerId);
  });

  el.card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    updateDrag(currentX);
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    el.card.classList.remove("dragging");

    if (currentX < -95) {
      el.card.style.transform = "translateX(-420px) rotate(-20deg)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("left"), 150);
    } else if (currentX > 95) {
      el.card.style.transform = "translateX(420px) rotate(20deg)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("right"), 150);
    } else {
      el.card.style.transform = "";
      el.badgeLeft.style.opacity = "0";
      el.badgeRight.style.opacity = "0";
    }
    currentX = 0;
  }

  el.card.addEventListener("pointerup", endDrag);
  el.card.addEventListener("pointercancel", endDrag);

  el.btnLeft.addEventListener("click", () => choose("left"));
  el.btnRight.addEventListener("click", () => choose("right"));

  renderStats();
  renderCard();
})();
