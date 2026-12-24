(() => {
  const CUSTOM_CARDS_KEY = "nf_custom_cards_v1";
  const SETTINGS_PASSWORD = "1488";

  const baseCards = Array.isArray(window.CARDS) ? window.CARDS : [];
  let customCards = loadCustomCards();
  let cards = [...baseCards, ...customCards];

  const stats = { rating: 50, treasury: 50, security: 50, people: 50, loot: 0 };

  const DEPUTY_FILES = [
    "q1.jpg", "q2.jpg", "q3.jpg", "q4.jpg", "q5.jpg", "q6.jpg",
    "q7.jpg", "q8.jpg", "q9.jpg", "q10.jpg", "q11.jpg"
  ];

  const STAT_LABELS = {
    rating: "Рейтинг",
    treasury: "Казна",
    security: "Безопасность",
    people: "Народ"
  };

  let day = 1;
  let currentCard = null;
  let lastCardId = null;
  let deckQueue = [];
  let gameOver = false;
  let endlessMode = false;
  let lastDeputyFile = "";
  let settingsUnlocked = false;

  let startX = 0;
  let startY = 0;
  let currentX = 0;
  let currentY = 0;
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

  let lootBoxEl = null;
  let lootBarEl = null;
  let lootValueEl = null;
  let actionsRowEl = null;
  let btnDownEl = null;
  let btnUpEl = null;
  let badgeDownEl = null;
  let badgeUpEl = null;

  function loadCustomCards() {
    try {
      const raw = localStorage.getItem(CUSTOM_CARDS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function refillDeckQueue() {
    if (!cards.length) {
      deckQueue = [];
      return;
    }
    const nextQueue = shuffleArray(cards);
    if (nextQueue.length > 1 && lastCardId !== null && nextQueue[0].id === lastCardId) {
      const swapIdx = 1 + Math.floor(Math.random() * (nextQueue.length - 1));
      [nextQueue[0], nextQueue[swapIdx]] = [nextQueue[swapIdx], nextQueue[0]];
    }
    deckQueue = nextQueue;
  }

  function drawNextCard() {
    if (!cards.length) return null;
    if (!deckQueue.length) refillDeckQueue();
    const nextCard = deckQueue.shift();
    lastCardId = nextCard ? nextCard.id : null;
    return nextCard;
  }

  function syncCardsPool(resetQueue = false) {
    cards = [...baseCards, ...customCards];
    if (resetQueue) {
      deckQueue = [];
      lastCardId = null;
      currentCard = drawNextCard();
    } else {
      const validIds = new Set(cards.map((c) => c.id));
      deckQueue = deckQueue.filter((c) => validIds.has(c.id));
    }
  }

  function saveCustomCards() {
    try {
      localStorage.setItem(CUSTOM_CARDS_KEY, JSON.stringify(customCards));
    } catch {
      // ignore storage errors
    }
    syncCardsPool(false);
  }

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

  function ensureLayoutAndControls() {
    const oldFixed = document.getElementById("nf-loot-box");
    if (oldFixed) oldFixed.remove();
    const oldBtnLoot = document.getElementById("nf-btn-loot");
    if (oldBtnLoot) oldBtnLoot.remove();

    if (!document.getElementById("nf-hud-styles")) {
      const s = document.createElement("style");
      s.id = "nf-hud-styles";
      s.textContent = `
        html, body {
          overflow-x: hidden !important;
          max-width: 100vw !important;
        }
        #nf-loot-inline {
          display: block !important;
          position: static !important;
          left: auto !important;
          right: auto !important;
          transform: none !important;
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
          margin: 8px 0 10px !important;
          padding: 9px 12px !important;
          border-radius: 14px !important;
          background: rgba(15,23,42,0.92) !important;
          border: 1px solid #334155 !important;
          color: #f8fafc !important;
          font-family: system-ui,-apple-system,sans-serif !important;
        }
        #nf-loot-head {
          display: flex !important;
          justify-content: space-between !important;
          align-items: center !important;
          gap: 8px !important;
          font-size: 12px !important;
          line-height: 1.2 !important;
          margin-bottom: 6px !important;
          white-space: nowrap !important;
        }
        #card {
          position: relative !important;
          width: 100% !important;
          max-width: 100% !important;
          margin-left: 0 !important;
          margin-right: 0 !important;
          box-sizing: border-box !important;
          will-change: transform, opacity;
        }
        #nf-actions-row {
          width: 100% !important;
          max-width: 100% !important;
          box-sizing: border-box !important;
          display: grid !important;
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          gap: 10px !important;
          margin-top: 8px !important;
        }
        #btn-left, #btn-right, .nf-act-btn {
          width: 100% !important;
          max-width: 100% !important;
          margin: 0 !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          min-height: 46px !important;
          padding: 10px 12px !important;
          border-radius: 14px !important;
          font-weight: 700 !important;
          font-size: 13px !important;
          line-height: 1.15 !important;
          white-space: nowrap !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          cursor: pointer !important;
          box-sizing: border-box !important;
        }
        .nf-act-down {
          border: 1px solid #eab308 !important;
          background: #422006 !important;
          color: #fef08a !important;
        }
        .nf-act-up {
          border: 1px solid #f97316 !important;
          background: #431407 !important;
          color: #fed7aa !important;
        }
        .nf-vbadge {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          padding: 6px 12px;
          border-radius: 10px;
          font-weight: 800;
          font-size: 13px;
          opacity: 0;
          pointer-events: none;
          z-index: 20;
          border: 2px solid currentColor;
          background: rgba(15,23,42,0.9);
          white-space: nowrap;
        }
        #nf-badge-down { bottom: 14px; color: #facc15; }
        #nf-badge-up { top: 14px; color: #fb923c; }
      `;
      document.head.appendChild(s);
    }

    if (!lootBoxEl && el.card && el.card.parentElement) {
      lootBoxEl = document.createElement("div");
      lootBoxEl.id = "nf-loot-inline";
      lootBoxEl.innerHTML = `
        <div id="nf-loot-head">
          <strong>Распил (цель 100%)</strong>
          <span id="nf-loot-val">0%</span>
        </div>
        <div style="height:9px;background:#1e293b;border-radius:999px;overflow:hidden;">
          <div id="nf-loot-bar" style="height:100%;width:0%;background:#eab308;transition:width .2s;"></div>
        </div>
      `;
      el.card.parentElement.insertBefore(lootBoxEl, el.card);
      lootBarEl = document.getElementById("nf-loot-bar");
      lootValueEl = document.getElementById("nf-loot-val");
    }

    if (el.card && !badgeDownEl) {
      badgeDownEl = document.createElement("div");
      badgeDownEl.id = "nf-badge-down";
      badgeDownEl.className = "nf-vbadge";
      badgeDownEl.textContent = "↓ РАСПИЛ";

      badgeUpEl = document.createElement("div");
      badgeUpEl.id = "nf-badge-up";
      badgeUpEl.className = "nf-vbadge";
      badgeUpEl.textContent = "↑ В КАРМАН";

      el.card.appendChild(badgeDownEl);
      el.card.appendChild(badgeUpEl);
    }

    if (el.btnLeft && el.btnRight && !actionsRowEl) {
      const parent = el.btnRight.parentElement;
      if (parent) {
        parent.style.display = "grid";
        parent.style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
        parent.style.gap = "10px";
      }

      const row = document.createElement("div");
      row.id = "nf-actions-row";

      btnDownEl = document.createElement("button");
      btnDownEl.type = "button";
      btnDownEl.className = "nf-act-btn nf-act-down";
      btnDownEl.textContent = "↓ Распил";
      btnDownEl.onclick = () => choose("down");

      btnUpEl = document.createElement("button");
      btnUpEl.type = "button";
      btnUpEl.className = "nf-act-btn nf-act-up";
      btnUpEl.textContent = "↑ В карман";
      btnUpEl.onclick = () => choose("up");

      row.appendChild(btnDownEl);
      row.appendChild(btnUpEl);
      if (parent) parent.insertAdjacentElement("afterend", row);
      actionsRowEl = row;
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
    const candidates = [`deputies/${file}`, `./deputies/${file}`, `../deputies/${file}`];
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
    for (const key of ["rating", "treasury", "security", "people", "loot"]) {
      stats[key] = clamp(stats[key], 0, 100);
    }
    for (const key of ["rating", "treasury", "security", "people"]) {
      const val = stats[key];
      const bar = el[key];
      if (!bar) continue;
      bar.style.width = `${val}%`;
      if (val <= 20 || val >= 85) bar.style.background = "#ef4444";
      else if (val <= 35) bar.style.background = "#f59e0b";
      else bar.style.background = "#22c55e";
    }
    if (lootBarEl && lootValueEl) {
      lootBarEl.style.width = `${stats.loot}%`;
      lootValueEl.textContent = `${stats.loot}%`;
    }
    applyStatLabels();
    if (el.day) el.day.textContent = endlessMode ? `День ${day} • ∞` : `День ${day}`;
  }

  function renderCard() {
    if (!cards.length) {
      el.role.textContent = "Ошибка";
      el.text.textContent = "Карточки не найдены.";
      return;
    }
    if (!currentCard) currentCard = drawNextCard();

    const card = currentCard;
    setRandomDeputyImage();
    el.role.textContent = card.role;
    el.text.textContent = card.text;
    el.badgeLeft.textContent = card.left.label;
    el.badgeRight.textContent = card.right.label;
    el.btnLeft.textContent = `← ${card.left.label}`;
    el.btnRight.textContent = `${card.right.label} →`;
    if (actionsRowEl) actionsRowEl.style.display = "";

    el.card.style.transition = "none";
    el.card.style.transform = "translate3d(0px, 0px, 0px) rotate(0deg) scale(1)";
    el.card.style.opacity = "1";
    requestAnimationFrame(() => {
      el.card.style.transition = "";
    });

    el.badgeLeft.style.opacity = "0";
    el.badgeRight.style.opacity = "0";
    if (badgeDownEl) badgeDownEl.style.opacity = "0";
    if (badgeUpEl) badgeUpEl.style.opacity = "0";
  }

  function checkEndgame() {
    if (endlessMode) return null;
    if (stats.loot >= 100) {
      return { win: true, text: "Ты вывел 100% бюджета в офшоры и ушёл на пенсию непойманным." };
    }
    const reasons = {
      rating: ["Импичмент за нулевой рейтинг.", "Культ личности вышел из-под контроля."],
      treasury: ["Казна пуста — даже на печать не хватило.", "Инфляция съела всё, включая шкалу."],
      security: ["Охрана ушла в отпуск в полном составе.", "Силовики устроили перестановку кабинетов."],
      people: ["Народ устроил флешмоб на главной площади.", "Граждане устали кивать и выключили свет."]
    };
    for (const key of Object.keys(reasons)) {
      if (stats[key] <= 0) return { win: false, text: reasons[key][0] };
      if (stats[key] >= 100) return { win: false, text: reasons[key][1] };
    }
    return null;
  }

  function startGame(isEndless = false) {
    endlessMode = Boolean(isEndless);
    stats.rating = 50;
    stats.treasury = 50;
    stats.security = 50;
    stats.people = 50;
    stats.loot = 0;
    day = 1;
    gameOver = false;
    syncCardsPool(true);
    el.btnLeft.style.display = "";
    el.btnRight.style.display = "";
    el.btnLeft.onclick = () => choose("left");
    el.btnRight.onclick = () => choose("right");
    renderStats();
    renderCard();
  }

  function restartGame() {
    startGame(endlessMode);
  }

  function showGameOver(endState) {
    gameOver = true;
    el.role.textContent = endState.win ? `Победа • День ${day}` : `Конец срока • День ${day}`;
    el.text.textContent = `${endState.text} Нажми «Ещё раз», чтобы начать заново.`;
    el.card.style.transform = "";
    el.card.style.opacity = "1";
    el.badgeLeft.style.opacity = "0";
    el.badgeRight.style.opacity = "0";
    if (badgeDownEl) badgeDownEl.style.opacity = "0";
    if (badgeUpEl) badgeUpEl.style.opacity = "0";
    if (actionsRowEl) actionsRowEl.style.display = "none";
    el.btnLeft.textContent = "Ещё раз";
    el.btnRight.textContent = "В меню";
    el.btnLeft.onclick = restartGame;
    el.btnRight.onclick = () => openMainMenu();
  }

  function choose(dir) {
    if (gameOver || !cards.length) return;
    const card = currentCard || drawNextCard();
    if (!card) return;

    const rFx = (card.right && card.right.effects) || {};
    const rightSpend = Math.max(0, -(rFx.treasury || 0));

    if (dir === "down") {
      stats.treasury = clamp(stats.treasury + (rFx.treasury || 0) - 10, 0, 100);
      stats.rating = clamp(stats.rating + (rFx.rating || 0) - 8, 0, 100);
      stats.people = clamp(stats.people + (rFx.people || 0) - 8, 0, 100);
      stats.security = clamp(stats.security + (rFx.security || 0), 0, 100);
      stats.loot = clamp(stats.loot + 14 + Math.round(rightSpend * 0.4), 0, 100);
    } else if (dir === "up") {
      const pocketGain = Math.max(20, rightSpend + 10);
      stats.treasury = clamp(stats.treasury - pocketGain, 0, 100);
      stats.loot = clamp(stats.loot + pocketGain, 0, 100);
      stats.rating = clamp(stats.rating - 6, 0, 100);
      stats.people = clamp(stats.people - 10, 0, 100);
      stats.security = clamp(stats.security - 4, 0, 100);
    } else {
      const side = dir === "left" ? card.left : card.right;
      const fx = side.effects || {};
      for (const key of ["rating", "treasury", "security", "people", "loot"]) {
        stats[key] = clamp(stats[key] + (fx[key] || 0), 0, 100);
      }
    }

    day += 1;
    renderStats();

    const endState = checkEndgame();
    if (endState) {
      showGameOver(endState);
      return;
    }

    currentCard = drawNextCard();
    el.btnLeft.onclick = () => choose("left");
    el.btnRight.onclick = () => choose("right");
    renderCard();
  }

  function updateDrag(dx, dy) {
    const rot = dx * 0.05;
    el.card.style.transform = `translate3d(${dx}px, ${dy}px, 0px) rotate(${rot}deg)`;

    const horiz = Math.abs(dx) >= Math.abs(dy);
    const ratio = clamp((horiz ? Math.abs(dx) : Math.abs(dy)) / 105, 0, 1);

    el.badgeLeft.style.opacity = horiz && dx < 0 ? String(ratio) : "0";
    el.badgeRight.style.opacity = horiz && dx > 0 ? String(ratio) : "0";
    if (badgeDownEl) badgeDownEl.style.opacity = !horiz && dy > 0 ? String(ratio) : "0";
    if (badgeUpEl) badgeUpEl.style.opacity = !horiz && dy < 0 ? String(ratio) : "0";
  }

  el.card.addEventListener("pointerdown", (e) => {
    if (gameOver) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    currentX = 0;
    currentY = 0;
    el.card.classList.add("dragging");
    el.card.setPointerCapture(e.pointerId);
  });

  el.card.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    currentY = e.clientY - startY;
    updateDrag(currentX, currentY);
  });

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    el.card.classList.remove("dragging");

    const horiz = Math.abs(currentX) >= Math.abs(currentY);
    if (horiz && currentX < -95) {
      el.card.style.transform = "translate3d(-420px, 0px, 0px) rotate(-20deg)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("left"), 150);
    } else if (horiz && currentX > 95) {
      el.card.style.transform = "translate3d(420px, 0px, 0px) rotate(20deg)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("right"), 150);
    } else if (!horiz && currentY > 95) {
      el.card.style.transform = "translate3d(0px, 280px, 0px) scale(0.95)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("down"), 150);
    } else if (!horiz && currentY < -95) {
      el.card.style.transform = "translate3d(0px, -280px, 0px) scale(0.95)";
      el.card.style.opacity = "0";
      setTimeout(() => choose("up"), 150);
    } else {
      el.card.style.transform = "translate3d(0px, 0px, 0px) rotate(0deg) scale(1)";
      el.badgeLeft.style.opacity = "0";
      el.badgeRight.style.opacity = "0";
      if (badgeDownEl) badgeDownEl.style.opacity = "0";
      if (badgeUpEl) badgeUpEl.style.opacity = "0";
    }
    currentX = 0;
    currentY = 0;
  }

  el.card.addEventListener("pointerup", endDrag);
  el.card.addEventListener("pointercancel", endDrag);
  el.btnLeft.onclick = () => choose("left");
  el.btnRight.onclick = () => choose("right");

  // --- Главное меню и настройки ---
  function injectMenuStyles() {
    if (document.getElementById("nf-menu-styles")) return;
    const style = document.createElement("style");
    style.id = "nf-menu-styles";
    style.textContent = `
      .nf-overlay { position:fixed;inset:0;background:#0f172a;color:#f8fafc;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;font-family:system-ui,-apple-system,sans-serif; }
      .nf-overlay.hidden { display:none; }
      .nf-menu-title { font-size:28px;font-weight:800;margin-bottom:8px;text-align:center; }
      .nf-menu-sub { font-size:13px;color:#94a3b8;margin-bottom:28px;text-align:center; }
      .nf-menu-btns { width:100%;max-width:300px;display:flex;flex-direction:column;gap:12px; }
      .nf-btn { width:100%;padding:14px 18px;border-radius:14px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font-size:16px;font-weight:700;cursor:pointer; }
      .nf-btn-primary { background:#22c55e;border-color:#22c55e;color:#052e16; }
      .nf-btn-endless { background:#172554;border-color:#3b82f6;color:#dbeafe; }
      .nf-btn-danger { background:#ef4444;border-color:#ef4444;color:#fff;padding:6px 10px;font-size:12px;border-radius:8px;width:auto; }
      .nf-settings-panel { width:100%;max-width:420px;max-height:90vh;overflow-y:auto;background:#1e293b;border:1px solid #334155;border-radius:18px;padding:18px;box-sizing:border-box; }
      .nf-field { display:flex;flex-direction:column;gap:4px;margin-bottom:10px; }
      .nf-field label { font-size:12px;color:#cbd5e1; }
      .nf-input, .nf-textarea { width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#f8fafc;font-size:14px; }
      .nf-textarea { min-height:68px;resize:vertical; }
      .nf-grid-5 { display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:10px; }
      .nf-error { color:#f87171;font-size:13px;margin:6px 0 10px;min-height:18px; }
      .nf-ok { color:#4ade80;font-size:13px;margin:6px 0 10px;min-height:18px; }
      .nf-custom-item { background:#0f172a;border:1px solid #334155;border-radius:10px;padding:10px;margin-top:8px;font-size:13px; }
      .nf-custom-head { display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;font-weight:700;color:#facc15; }
      .nf-section-title { font-size:13px;font-weight:700;color:#e2e8f0;margin:12px 0 6px; }
    `;
    document.head.appendChild(style);
  }

  let menuOverlay;
  let settingsOverlay;

  function buildMenus() {
    injectMenuStyles();

    menuOverlay = document.createElement("div");
    menuOverlay.className = "nf-overlay";
    menuOverlay.innerHTML = `
      <div class="nf-menu-title">Некая Федерация</div>
      <div class="nf-menu-sub">Карточек в колоде: <span id="nf-cards-count">${cards.length}</span></div>
      <div class="nf-menu-btns">
        <button class="nf-btn nf-btn-primary" id="nf-btn-play">Играть</button>
        <button class="nf-btn nf-btn-endless" id="nf-btn-endless">Бесконечный режим</button>
        <button class="nf-btn" id="nf-btn-settings">Настройки</button>
      </div>
    `;
    document.body.appendChild(menuOverlay);

    settingsOverlay = document.createElement("div");
    settingsOverlay.className = "nf-overlay hidden";
    settingsOverlay.innerHTML = `
      <div class="nf-settings-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong style="font-size:18px;">Настройки</strong>
          <button class="nf-btn" id="nf-btn-close-settings" style="width:auto;padding:6px 12px;font-size:13px;">Назад</button>
        </div>
        <div id="nf-password-gate">
          <div class="nf-field">
            <label>Введите пароль для добавления вопросов</label>
            <input type="password" class="nf-input" id="nf-password-input" placeholder="Пароль" />
          </div>
          <div class="nf-error" id="nf-password-error"></div>
          <button class="nf-btn nf-btn-primary" id="nf-btn-unlock">Войти</button>
        </div>
        <div id="nf-editor-section" style="display:none;">
          <div class="nf-section-title">Новый вопрос</div>
          <div class="nf-field"><label>Должность / роль</label><input type="text" class="nf-input" id="nf-role" /></div>
          <div class="nf-field"><label>Текст вопроса</label><textarea class="nf-textarea" id="nf-text"></textarea></div>
          <div class="nf-section-title">Левая кнопка (←)</div>
          <div class="nf-field"><input type="text" class="nf-input" id="nf-left-label" placeholder="Подпись" /></div>
          <div class="nf-grid-5">
            <div class="nf-field"><label>Рейтинг</label><input type="number" class="nf-input" id="nf-l-rating" value="0" /></div>
            <div class="nf-field"><label>Казна</label><input type="number" class="nf-input" id="nf-l-treasury" value="0" /></div>
            <div class="nf-field"><label>Безопасность</label><input type="number" class="nf-input" id="nf-l-security" value="0" /></div>
            <div class="nf-field"><label>Народ</label><input type="number" class="nf-input" id="nf-l-people" value="0" /></div>
            <div class="nf-field"><label>Распил</label><input type="number" class="nf-input" id="nf-l-loot" value="0" /></div>
          </div>
          <div class="nf-section-title">Правая кнопка (→)</div>
          <div class="nf-field"><input type="text" class="nf-input" id="nf-right-label" placeholder="Подпись" /></div>
          <div class="nf-grid-5">
            <div class="nf-field"><label>Рейтинг</label><input type="number" class="nf-input" id="nf-r-rating" value="0" /></div>
            <div class="nf-field"><label>Казна</label><input type="number" class="nf-input" id="nf-r-treasury" value="0" /></div>
            <div class="nf-field"><label>Безопасность</label><input type="number" class="nf-input" id="nf-r-security" value="0" /></div>
            <div class="nf-field"><label>Народ</label><input type="number" class="nf-input" id="nf-r-people" value="0" /></div>
            <div class="nf-field"><label>Распил</label><input type="number" class="nf-input" id="nf-r-loot" value="0" /></div>
          </div>
          <div class="nf-ok" id="nf-editor-msg"></div>
          <button class="nf-btn nf-btn-primary" id="nf-btn-add-card">Добавить вопрос</button>
          <div class="nf-section-title" style="margin-top:16px;">Добавленные вопросы (<span id="nf-custom-count">${customCards.length}</span>)</div>
          <div id="nf-custom-list"></div>
        </div>
      </div>
    `;
    document.body.appendChild(settingsOverlay);

    document.getElementById("nf-btn-play").onclick = () => { menuOverlay.classList.add("hidden"); startGame(false); };
    document.getElementById("nf-btn-endless").onclick = () => { menuOverlay.classList.add("hidden"); startGame(true); };
    document.getElementById("nf-btn-settings").onclick = () => { menuOverlay.classList.add("hidden"); settingsOverlay.classList.remove("hidden"); renderSettingsView(); };
    document.getElementById("nf-btn-close-settings").onclick = () => { settingsOverlay.classList.add("hidden"); openMainMenu(); };
    document.getElementById("nf-btn-unlock").onclick = () => {
      const input = document.getElementById("nf-password-input");
      const err = document.getElementById("nf-password-error");
      if (input.value.trim() === SETTINGS_PASSWORD) {
        settingsUnlocked = true; err.textContent = ""; input.value = ""; renderSettingsView();
      } else {
        err.textContent = "Неверный пароль";
      }
    };
    document.getElementById("nf-btn-add-card").onclick = addCustomCardFromForm;
  }

  function openMainMenu() {
    const countEl = document.getElementById("nf-cards-count");
    if (countEl) countEl.textContent = String(cards.length);
    menuOverlay.classList.remove("hidden");
  }

  function renderSettingsView() {
    const gate = document.getElementById("nf-password-gate");
    const editor = document.getElementById("nf-editor-section");
    gate.style.display = settingsUnlocked ? "none" : "block";
    editor.style.display = settingsUnlocked ? "block" : "none";
    if (settingsUnlocked) renderCustomList();
  }

  function addCustomCardFromForm() {
    const role = document.getElementById("nf-role").value.trim() || "Неизвестный депутат";
    const text = document.getElementById("nf-text").value.trim();
    const leftLabel = document.getElementById("nf-left-label").value.trim() || "НЕТ";
    const rightLabel = document.getElementById("nf-right-label").value.trim() || "ДА";
    const msg = document.getElementById("nf-editor-msg");
    if (!text) { msg.style.color = "#f87171"; msg.textContent = "Напиши текст вопроса"; return; }

    customCards.push({
      id: Date.now(), role, image: "assets/images/placeholder.svg", text,
      left: {
        label: leftLabel,
        effects: {
          rating: Number(document.getElementById("nf-l-rating").value) || 0,
          treasury: Number(document.getElementById("nf-l-treasury").value) || 0,
          security: Number(document.getElementById("nf-l-security").value) || 0,
          people: Number(document.getElementById("nf-l-people").value) || 0,
          loot: Number(document.getElementById("nf-l-loot").value) || 0
        }
      },
      right: {
        label: rightLabel,
        effects: {
          rating: Number(document.getElementById("nf-r-rating").value) || 0,
          treasury: Number(document.getElementById("nf-r-treasury").value) || 0,
          security: Number(document.getElementById("nf-r-security").value) || 0,
          people: Number(document.getElementById("nf-r-people").value) || 0,
          loot: Number(document.getElementById("nf-r-loot").value) || 0
        }
      }
    });
    saveCustomCards();
    for (const id of ["nf-role","nf-text","nf-left-label","nf-right-label"]) document.getElementById(id).value = "";
    for (const id of ["nf-l-rating","nf-l-treasury","nf-l-security","nf-l-people","nf-l-loot","nf-r-rating","nf-r-treasury","nf-r-security","nf-r-people","nf-r-loot"]) {
      document.getElementById(id).value = "0";
    }
    msg.style.color = "#4ade80"; msg.textContent = "Вопрос добавлен в колоду!";
    renderCustomList();
  }

  function renderCustomList() {
    const listEl = document.getElementById("nf-custom-list");
    const countEl = document.getElementById("nf-custom-count");
    countEl.textContent = String(customCards.length);
    listEl.innerHTML = "";
    if (!customCards.length) {
      listEl.innerHTML = `<div style="color:#94a3b8;font-size:13px;">Пока нет кастомных вопросов.</div>`;
      return;
    }
    customCards.forEach((c, idx) => {
      const item = document.createElement("div");
      item.className = "nf-custom-item";
      const head = document.createElement("div");
      head.className = "nf-custom-head";
      const roleSpan = document.createElement("span");
      roleSpan.textContent = c.role;
      const delBtn = document.createElement("button");
      delBtn.className = "nf-btn nf-btn-danger";
      delBtn.textContent = "Удалить";
      delBtn.onclick = () => { customCards.splice(idx, 1); saveCustomCards(); renderCustomList(); };
      head.appendChild(roleSpan); head.appendChild(delBtn);
      const body = document.createElement("div");
      body.textContent = c.text;
      item.appendChild(head); item.appendChild(body);
      listEl.appendChild(item);
    });
  }

  ensureLayoutAndControls();
  syncCardsPool(true);
  renderStats();
  renderCard();
  buildMenus();
})();

