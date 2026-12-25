const starsContainer = document.getElementById("stars");
const starCount = 75;

for (let i = 0; i < starCount; i++) {
  const star = document.createElement("span");
  star.className = "star";
  const size = Math.random() * 1.4 + 0.7;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.setProperty("--dur", `${(Math.random() * 3.2 + 2.4).toFixed(1)}s`);
  star.style.setProperty("--delay", `${(Math.random() * 4.5).toFixed(1)}s`);
  starsContainer.appendChild(star);
}

const mainStageEl = document.getElementById("mainStage");
const titleEl = document.getElementById("title");
const sceneEl = document.getElementById("scene");
const heartEl = document.getElementById("heart");
const giftStageEl = document.getElementById("giftStage");
const giftBtnEl = document.getElementById("giftBtn");
const giftHintEl = document.getElementById("giftHint");
const timelineLineEl = document.getElementById("timelineLine");
const followBlockEl = document.getElementById("followBlock");
const wrongBtnEl = document.getElementById("wrongBtn");
const rightBtnEl = document.getElementById("rightBtn");
const quizStageEl = document.getElementById("quizStage");
const quizIntroEl = document.getElementById("quizIntro");
const quizCardEl = document.getElementById("quizCard");
const quizQuestionEl = document.getElementById("quizQuestion");
const quizOptionsEl = document.getElementById("quizOptions");
const quizFeedbackEl = document.getElementById("quizFeedback");
const burstLayerEl = document.getElementById("burstLayer");
const arStageEl = document.getElementById("arStage");

const starColors = [
  { color: "#fff7e6", glow: "rgba(255, 240, 200, 0.9)" },
  { color: "#ffd89b", glow: "rgba(255, 205, 130, 0.85)" },
  { color: "#ffe8f0", glow: "rgba(255, 210, 225, 0.8)" },
  { color: "#fffdf9", glow: "rgba(255, 255, 255, 0.95)" }
];
const starGlyphs = ["✦", "✧", "★", "✶", "·"];

const questions = [
  {
    question: "When will we complete our second year?",
    options: [
      { label: "14/2", answer: "wrong" },
      { label: "5/12", answer: "correct" },
      { label: "9/8", answer: "wrong" },
      { label: "21/10", answer: "wrong" }
    ]
  },
  {
    question: "Who is the best person in the world?",
    options: [
      { label: "Alex", answer: "wrong" },
      { label: "King Loli", answer: "correct" },
      { label: "Noah", answer: "wrong" },
      { label: "Maya", answer: "wrong" }
    ]
  }
];

let currentQuestionIndex = 0;
let quizLocked = false;
let giftOpened = false;
let feedbackTimer = null;

function renderQuestion(index) {
  const item = questions[index];
  if (!item) return;

  quizLocked = false;
  quizQuestionEl.textContent = item.question;
  quizOptionsEl.innerHTML = "";

  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.dataset.answer = opt.answer;
    btn.textContent = opt.label;
    quizOptionsEl.appendChild(btn);
  });
}

function spawnStarsBurst(originX, originY, count = 56, spread = 260) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "burst-star";
    const glyph = starGlyphs[i % starGlyphs.length];
    s.textContent = glyph;

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = spread * (0.3 + Math.random() * 0.9);
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 55;

    const palette = starColors[Math.floor(Math.random() * starColors.length)];
    const baseSize = glyph === "·" ? 1.1 : 1.05;

    s.style.setProperty("--x", `${originX}px`);
    s.style.setProperty("--y", `${originY}px`);
    s.style.setProperty("--tx", `${tx.toFixed(1)}px`);
    s.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    s.style.setProperty("--size", `${(Math.random() * 1.15 + baseSize).toFixed(2)}rem`);
    s.style.setProperty("--color", palette.color);
    s.style.setProperty("--glow", palette.glow);
    s.style.setProperty("--rot", `${(Math.random() * 140 - 70).toFixed(0)}deg`);
    s.style.setProperty("--dur", `${(Math.random() * 1.15 + 1.55).toFixed(2)}s`);
    s.style.setProperty("--delay", `${(Math.random() * 0.28).toFixed(2)}s`);

    burstLayerEl.appendChild(s);
    setTimeout(() => s.remove(), 3200);
  }
}

function spawnScreenCelebration() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const points = [
    [w * 0.5, h * 0.45, 70, 320],
    [w * 0.25, h * 0.3, 45, 240],
    [w * 0.75, h * 0.3, 45, 240],
    [w * 0.22, h * 0.72, 42, 230],
    [w * 0.78, h * 0.72, 42, 230]
  ];

  points.forEach(([x, y, count, spread], idx) => {
    setTimeout(() => spawnStarsBurst(x, y, count, spread), idx * 180);
  });
}

setTimeout(() => {
  titleEl.classList.add("hide");

  setTimeout(() => {
    sceneEl.classList.add("show");

    setTimeout(() => {
      sceneEl.classList.add("kiss");

      setTimeout(() => {
        heartEl.classList.add("show");
      }, 1100);
    }, 1000);

    setTimeout(() => {
      sceneEl.classList.add("fade-out");

      setTimeout(() => {
        sceneEl.classList.remove("show");
        giftStageEl.classList.add("show");
      }, 850);
    }, 5000);
  }, 550);
}, 5000);

giftBtnEl.addEventListener("click", () => {
  const rect = giftBtnEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  if (!giftOpened) {
    giftOpened = true;
    giftBtnEl.classList.add("opened");
    giftHintEl.classList.add("hide");

    spawnStarsBurst(cx, cy, 62, 270);
    setTimeout(() => spawnStarsBurst(cx, cy - 18, 42, 310), 380);

    setTimeout(() => {
      giftBtnEl.classList.add("compact");
      timelineLineEl.classList.add("show");

      setTimeout(() => {
        followBlockEl.classList.add("show");
      }, 2000);
    }, 2000);
  } else {
    spawnStarsBurst(cx, cy, 34, 210);
  }
});

wrongBtnEl.addEventListener("click", () => {
  wrongBtnEl.classList.remove("shake-no");
  void wrongBtnEl.offsetWidth;
  wrongBtnEl.classList.add("shake-no");
});

rightBtnEl.addEventListener("click", () => {
  spawnScreenCelebration();
  rightBtnEl.style.background = "rgba(255, 216, 155, 0.34)";

  currentQuestionIndex = 0;
  renderQuestion(currentQuestionIndex);

  setTimeout(() => {
    giftStageEl.classList.remove("show");
    giftStageEl.classList.add("hide");

    setTimeout(() => {
      quizStageEl.classList.add("show");
      quizIntroEl.classList.add("show");

      setTimeout(() => {
        quizIntroEl.classList.remove("show");

        setTimeout(() => {
          quizCardEl.classList.add("show");
        }, 500);
      }, 2000);
    }, 550);
  }, 900);
});

quizOptionsEl.addEventListener("click", (event) => {
  const btn = event.target.closest(".quiz-option");
  if (!btn || quizLocked) return;

  const isCorrect = btn.dataset.answer === "correct";

  if (isCorrect) {
    quizLocked = true;
    btn.classList.add("correct-pick");
    quizFeedbackEl.classList.remove("show");
    spawnScreenCelebration();

    if (currentQuestionIndex + 1 < questions.length) {
      setTimeout(() => {
        quizCardEl.classList.remove("show");

        setTimeout(() => {
          currentQuestionIndex += 1;
          renderQuestion(currentQuestionIndex);
          quizCardEl.classList.add("show");
        }, 500);
      }, 1700);
    } else if (arStageEl) {
      setTimeout(() => {
        quizStageEl.classList.remove("show");
        quizStageEl.classList.add("hide");
        if (mainStageEl) mainStageEl.classList.add("is-hidden");
        arStageEl.classList.remove("is-hidden");
        if (typeof window.startArStageSequence === "function") {
          window.startArStageSequence();
        }
      }, 1900);
    }
    return;
  }

  btn.classList.remove("shake-no");
  void btn.offsetWidth;
  btn.classList.add("shake-no");

  quizFeedbackEl.classList.add("show");
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    quizFeedbackEl.classList.remove("show");
  }, 1500);
});

(() => {
  const canvas = document.getElementById("arStarsCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let w = 0;
  let h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const stars = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    w = rect.width || window.innerWidth;
    h = rect.height || window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStar(cx, cy, spikes, outerR, innerR, rot, fill, stroke, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
    ctx.restore();
  }

  function initStars(count = 44) {
    stars.length = 0;
    for (let i = 0; i < count; i++) {
      const isGhost = i % 2 === 0;
      const size = Math.pow(Math.random(), 1.7) * 28 + 7;
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: size,
        rot: (Math.random() - 0.5) * 0.45,
        vy: -(Math.random() * 0.22 + 0.08),
        vx: (Math.random() - 0.5) * 0.14,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.025 + 0.012,
        isGhost,
        sparkle: Math.random() < 0.35
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const safeRadius = Math.min(w, h) * 0.28;

    for (const s of stars) {
      s.x += s.vx;
      s.y += s.vy;
      s.phase += s.speed;

      if (s.y < -60) {
        s.y = h + 60;
        s.x = Math.random() * w;
      }

      const wave = (Math.sin(s.phase) + 1) / 2;
      const baseAlpha = s.isGhost ? 0.06 + wave * 0.38 : 0.72 + wave * 0.25;
      const dist = Math.hypot(s.x - cx, s.y - cy);
      const centerFade = dist < safeRadius ? 0.35 : 1;
      const finalAlpha = baseAlpha * centerFade;

      const fill = s.isGhost ? "rgba(244, 198, 122, 0.55)" : "#f2c46d";
      const stroke = s.isGhost ? "rgba(227, 174, 92, 0.35)" : "#d99b38";

      drawStar(s.x, s.y, 5, s.r, s.r * 0.44, s.rot, fill, stroke, finalAlpha);

      if (s.sparkle && wave > 0.78) {
        const gAlpha = Math.min((wave - 0.78) * 3.2, 0.9) * centerFade;
        ctx.save();
        ctx.globalAlpha = gAlpha;
        ctx.strokeStyle = "#fff8e6";
        ctx.lineWidth = 1.2;
        const len = s.r * 0.55;
        ctx.beginPath();
        ctx.moveTo(s.x - len, s.y);
        ctx.lineTo(s.x + len, s.y);
        ctx.moveTo(s.x, s.y - len);
        ctx.lineTo(s.x, s.y + len);
        ctx.stroke();
        ctx.restore();
      }
    }

    requestAnimationFrame(loop);
  }

  resize();
  initStars();
  window.addEventListener("resize", () => {
    resize();
    initStars(stars.length);
  });
  loop();

  const arStage = document.getElementById("arStage");
  const envScene = document.getElementById("envScene");
  const envBtn = document.getElementById("envelopeBtn");
  const pinkCursor = document.getElementById("pinkCursor");
  if (!arStage || !envScene || !envBtn) return;

  let started = false;
  let closedByUser = false;

  function setEnvelopeState(open) {
    envBtn.classList.toggle("is-open", open);
    envScene.classList.toggle("revealed", open);
    envBtn.setAttribute("aria-expanded", String(open));
  }

  function runAutoSequence() {
    if (started) return;
    started = true;

    setTimeout(() => {
      envScene.classList.add("show");

      setTimeout(() => {
        if (pinkCursor) pinkCursor.classList.add("arrived");

        setTimeout(() => {
          setEnvelopeState(true);

          setTimeout(() => {
            if (pinkCursor) pinkCursor.classList.add("done");
          }, 650);

          setTimeout(() => {
            arStage.classList.add("fade-out");

            setTimeout(() => {
              arStage.classList.add("is-hidden");
              const houseStageEl = document.getElementById("houseStage");
              if (houseStageEl) {
                houseStageEl.classList.remove("is-hidden");
              }
            }, 650);
          }, 3000);
        }, 1150);
      }, 450);
    }, 3000);
  }

  window.startArStageSequence = runAutoSequence;

  envBtn.addEventListener("click", () => {
    if (envBtn.classList.contains("is-open")) {
      closedByUser = true;
      setEnvelopeState(false);
    }
  });

  envBtn.addEventListener("pointerenter", () => {
    if (closedByUser && !envBtn.classList.contains("is-open")) {
      closedByUser = false;
      setEnvelopeState(true);
    }
  });
})();

(() => {
  const houseStage = document.getElementById("houseStage");
  const counterEl = document.getElementById("houseCounter");
  const hiddenChars = Array.from(document.querySelectorAll(".hidden-char"));
  const matchStage = document.getElementById("matchStage");
  if (!houseStage || hiddenChars.length === 0) return;

  let foundCount = 0;
  let celebrationPlayed = false;
  let transitionedToMatch = false;

  let miniLayer = document.getElementById("miniStarsLayer");
  if (!miniLayer) {
    miniLayer = document.createElement("div");
    miniLayer.id = "miniStarsLayer";
    miniLayer.style.cssText =
      "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;overflow:hidden;z-index:10000;";
    document.body.appendChild(miniLayer);
  }

  function updateCounter() {
    if (counterEl) {
      counterEl.textContent = `${foundCount} / ${hiddenChars.length}`;
    }
  }

  function createMiniStarSvg(sizePx) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("width", String(sizePx));
    svg.setAttribute("height", String(sizePx));

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M16 2.5l3.9 8.4 9.2 1.2-6.7 6.4 1.7 9.1L16 23.2l-8.1 4.4 1.7-9.1-6.7-6.4 9.2-1.2L16 2.5z"
    );
    path.setAttribute("fill", "#f8cb79");
    path.setAttribute("stroke", "#e8a84a");
    path.setAttribute("stroke-width", "1.4");
    path.setAttribute("stroke-linejoin", "round");

    svg.appendChild(path);
    return svg;
  }

  function createPinkHeartSvg(sizePx) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 32 32");
    svg.setAttribute("width", String(sizePx));
    svg.setAttribute("height", String(sizePx));

    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M16 28.2C15.5 28.2 4 20.6 4 11.7 4 7.4 7.3 4.3 11.3 4.3c2.4 0 4.2 1.1 4.7 2.5.5-1.4 2.3-2.5 4.7-2.5 4 0 7.3 3.1 7.3 7.4 0 8.9-11.5 16.5-12 16.5z"
    );
    path.setAttribute("fill", "#f7b5c9");
    path.setAttribute("stroke", "#e58ba7");
    path.setAttribute("stroke-width", "1.2");

    svg.appendChild(path);
    return svg;
  }

  function spawnDenseMiniStars(originX, originY, count = 130, spread = 340, includeHearts = false) {
    for (let i = 0; i < count; i++) {
      const size = Math.round(Math.random() * 9 + 11);
      const useHeart = includeHearts && i % 2 === 0;
      const shape = useHeart ? createPinkHeartSvg(size) : createMiniStarSvg(size);
      shape.classList.add("mini-star-burst");

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const distance = spread * (0.18 + Math.random() * 0.95);
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 55;

      shape.style.setProperty("--x", `${originX}px`);
      shape.style.setProperty("--y", `${originY}px`);
      shape.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      shape.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      shape.style.setProperty("--size", `${size}px`);
      shape.style.setProperty("--rot", `${(Math.random() * 160 - 80).toFixed(0)}deg`);
      shape.style.setProperty("--dur", `${(Math.random() * 0.95 + 1.45).toFixed(2)}s`);
      shape.style.setProperty("--delay", `${(Math.random() * 0.35).toFixed(2)}s`);

      miniLayer.appendChild(shape);
      setTimeout(() => shape.remove(), 3000);
    }
  }

  function triggerAllFoundMiniBurst(lastX, lastY, includeHearts = false) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const bursts = [
      [lastX || w * 0.5, lastY || h * 0.5, 140, 340],
      [w * 0.5, h * 0.48, 160, 390],
      [w * 0.22, h * 0.35, 95, 270],
      [w * 0.78, h * 0.35, 95, 270],
      [w * 0.3, h * 0.72, 90, 260],
      [w * 0.7, h * 0.72, 90, 260]
    ];

    bursts.forEach(([x, y, count, spread], idx) => {
      setTimeout(() => spawnDenseMiniStars(x, y, count, spread, includeHearts), idx * 140);
    });
  }

  function scheduleMatchTransition() {
    if (transitionedToMatch) return;
    transitionedToMatch = true;

    setTimeout(() => {
      houseStage.classList.add("fade-out");

      setTimeout(() => {
        houseStage.classList.add("is-hidden");
        if (matchStage) {
          matchStage.classList.remove("is-hidden");
          if (typeof window.redrawMatchLines === "function") {
            setTimeout(() => window.redrawMatchLines(), 120);
          }
        }
      }, 650);
    }, 2000);
  }

  hiddenChars.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      spawnDenseMiniStars(cx, cy, 45, 175);

      if (btn.dataset.found !== "true") {
        btn.dataset.found = "true";
        btn.classList.add("found");
        foundCount += 1;
        updateCounter();

        if (foundCount === hiddenChars.length && !celebrationPlayed) {
          celebrationPlayed = true;
          triggerAllFoundMiniBurst(cx, cy);
          scheduleMatchTransition();
        }
      }
    });
  });

  const finaleStage = document.getElementById("finaleStage");
  const finaleFrame = document.getElementById("finaleFrame");
  const finaleBorderLayer = document.getElementById("finaleBorderLayer");
  let finaleBuilt = false;
  let finaleTimer = null;

  function buildFinaleBorder() {
    if (finaleBuilt || !finaleFrame || !finaleBorderLayer) return;
    finaleBuilt = true;
    finaleBorderLayer.innerHTML = "";

    const rect = finaleFrame.getBoundingClientRect();
    const w = Math.max(rect.width - 20, 260);
    const h = Math.max(rect.height - 20, 240);
    const inset = 12;

    const points = [];
    const topCount = Math.max(7, Math.round(w / 62));
    const sideCount = Math.max(4, Math.round(h / 72));

    for (let i = 0; i <= topCount; i++) {
      const x = inset + ((w - inset * 2) * i) / topCount;
      points.push({ x, y: inset, rot: (Math.random() * 14 - 7).toFixed(1) });
    }
    for (let i = 1; i < sideCount; i++) {
      const y = inset + ((h - inset * 2) * i) / sideCount;
      points.push({ x: w - inset, y, rot: (Math.random() * 16 - 8).toFixed(1) });
    }
    for (let i = topCount; i >= 0; i--) {
      const x = inset + ((w - inset * 2) * i) / topCount;
      points.push({ x, y: h - inset, rot: (Math.random() * 14 - 7).toFixed(1) });
    }
    for (let i = sideCount - 1; i >= 1; i--) {
      const y = inset + ((h - inset * 2) * i) / sideCount;
      points.push({ x: inset, y, rot: (Math.random() * 16 - 8).toFixed(1) });
    }

    const svgNS = "http://www.w3.org/2000/svg";

    points.forEach((pt, idx) => {
      const heart = document.createElementNS(svgNS, "svg");
      heart.setAttribute("viewBox", "0 0 24 24");
      heart.classList.add("finale-heart");
      heart.style.left = `${(pt.x / w) * 100}%`;
      heart.style.top = `${(pt.y / h) * 100}%`;
      heart.style.setProperty("--rot", `${pt.rot}deg`);
      heart.style.setProperty("--dx", `${(Math.random() * 3 - 1.5).toFixed(1)}px`);
      heart.style.setProperty("--dy", `${(Math.random() * 3 - 1.5).toFixed(1)}px`);
      heart.style.setProperty("--tilt", `${(Math.random() * 6 - 3).toFixed(1)}deg`);
      heart.style.setProperty("--dur", `${(Math.random() * 2.2 + 3.4).toFixed(1)}s`);
      heart.style.setProperty("--delay", `${(Math.random() * 2.5).toFixed(1)}s`);

      const path = document.createElementNS(svgNS, "path");
      path.setAttribute(
        "d",
        "M12 21.2C11.5 21.2 3 15.5 3 9.3 3 6.1 5.4 3.8 8.4 3.8c1.8 0 3.1.8 3.6 1.9.5-1.1 1.8-1.9 3.6-1.9 3 0 5.4 2.3 5.4 5.5 0 6.2-8.5 11.9-9 11.9z"
      );
      path.setAttribute("fill", "#f36d7a");
      path.setAttribute("stroke", "#3a0308");
      path.setAttribute("stroke-width", "1.4");
      path.setAttribute("stroke-linejoin", "round");
      heart.appendChild(path);
      finaleBorderLayer.appendChild(heart);

      const next = points[(idx + 1) % points.length];
      const dot = document.createElement("span");
      dot.classList.add("finale-dot");
      dot.style.left = `${(((pt.x + next.x) / 2) / w) * 100}%`;
      dot.style.top = `${(((pt.y + next.y) / 2) / h) * 100}%`;
      dot.style.setProperty("--dx", `${(Math.random() * 2.4 - 1.2).toFixed(1)}px`);
      dot.style.setProperty("--dy", `${(Math.random() * 2.4 - 1.2).toFixed(1)}px`);
      dot.style.setProperty("--dur", `${(Math.random() * 2 + 3).toFixed(1)}s`);
      dot.style.setProperty("--delay", `${(Math.random() * 2).toFixed(1)}s`);
      finaleBorderLayer.appendChild(dot);
    });
  }

  function scheduleFinaleReveal() {
    if (!finaleStage) return;
    clearTimeout(finaleTimer);

    finaleTimer = setTimeout(() => {
      if (secretStage) {
        secretStage.classList.add("fade-out");
      }

      setTimeout(() => {
        if (secretStage) {
          secretStage.classList.add("is-hidden");
          secretStage.classList.remove("fade-out");
        }

        finaleStage.classList.remove("is-hidden");
        requestAnimationFrame(() => {
          finaleStage.classList.add("show");
          buildFinaleBorder();
        });
      }, 650);
    }, 3200);
  }

  window.addEventListener("resize", () => {
    if (finaleStage && !finaleStage.classList.contains("is-hidden")) {
      finaleBuilt = false;
      buildFinaleBorder();
    }
  });

  const secretStage = document.getElementById("secretStage");
  const secretIntro = document.getElementById("secretIntro");
  const secretWorkspace = document.getElementById("secretWorkspace");
  const secretEnvelopeBtn = document.getElementById("secretEnvelopeBtn");
  const secretLoveMsg = document.getElementById("secretLoveMsg");
  const dialEls = Array.from(document.querySelectorAll(".lock-dial"));
  const SECRET_CODE = [0, 5, 1, 2];
  const dialValues = [0, 0, 0, 0];
  const dialCelebrated = [false, false, false, false];
  let secretStarted = false;
  let secretUnlocked = false;
  let loveMsgTimer = null;

  function triggerSecretEnvelopeBurstAndMessage() {
    if (!secretEnvelopeBtn) return;
    const rect = secretEnvelopeBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    triggerAllFoundMiniBurst(cx, cy, true);

    clearTimeout(loveMsgTimer);
    if (secretLoveMsg) {
      secretLoveMsg.classList.remove("show");
      loveMsgTimer = setTimeout(() => {
        secretLoveMsg.classList.add("show");
      }, 450);
    }

    scheduleFinaleReveal();
  }

  function updateDialUI(idx, direction) {
    const dial = dialEls[idx];
    const valEl = document.getElementById(`dialVal${idx}`);
    if (!dial || !valEl) return;

    valEl.textContent = String(dialValues[idx]);
    valEl.classList.remove("spin-up", "spin-down");
    void valEl.offsetWidth;
    valEl.classList.add(direction === "up" ? "spin-up" : "spin-down");

    const isCorrect = dialValues[idx] === SECRET_CODE[idx];
    dial.classList.toggle("is-correct", isCorrect);

    if (isCorrect && !dialCelebrated[idx]) {
      dialCelebrated[idx] = true;
      const rect = dial.getBoundingClientRect();
      spawnDenseMiniStars(rect.left + rect.width / 2, rect.top + rect.height / 2, 50, 180);
    }

    const allCorrect = dialValues.every((v, i) => v === SECRET_CODE[i]);
    if (allCorrect && !secretUnlocked) {
      secretUnlocked = true;
      if (secretEnvelopeBtn) {
        secretEnvelopeBtn.classList.remove("is-locked");
        secretEnvelopeBtn.classList.add("is-ready");
        secretEnvelopeBtn.setAttribute("aria-disabled", "false");
      }
      const rect = secretEnvelopeBtn
        ? secretEnvelopeBtn.getBoundingClientRect()
        : { left: window.innerWidth * 0.5, top: window.innerHeight * 0.45, width: 0, height: 0 };
      triggerAllFoundMiniBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
    }
  }

  dialEls.forEach((dial) => {
    const idx = Number(dial.dataset.index);
    const upBtn = dial.querySelector(".dial-up");
    const downBtn = dial.querySelector(".dial-down");

    if (upBtn) {
      upBtn.addEventListener("click", () => {
        dialValues[idx] = (dialValues[idx] + 1) % 10;
        updateDialUI(idx, "up");
      });
    }

    if (downBtn) {
      downBtn.addEventListener("click", () => {
        dialValues[idx] = (dialValues[idx] - 1 + 10) % 10;
        updateDialUI(idx, "down");
      });
    }
  });

  if (secretEnvelopeBtn) {
    secretEnvelopeBtn.addEventListener("click", () => {
      if (!secretUnlocked) {
        secretEnvelopeBtn.classList.remove("shake-no");
        void secretEnvelopeBtn.offsetWidth;
        secretEnvelopeBtn.classList.add("shake-no");
        return;
      }

      const willOpen = !secretEnvelopeBtn.classList.contains("is-open");
      secretEnvelopeBtn.classList.toggle("is-open", willOpen);
      secretEnvelopeBtn.setAttribute("aria-expanded", String(willOpen));

      if (willOpen) {
        triggerSecretEnvelopeBurstAndMessage();
      } else if (secretLoveMsg) {
        clearTimeout(loveMsgTimer);
        clearTimeout(finaleTimer);
        secretLoveMsg.classList.remove("show");
      }
    });
  }

  function startSecretStage() {
    if (secretStarted || !secretStage) return;
    secretStarted = true;

    if (secretIntro) secretIntro.classList.remove("hide");
    if (secretWorkspace) secretWorkspace.classList.add("is-hidden");

    setTimeout(() => {
      if (secretIntro) secretIntro.classList.add("hide");
      setTimeout(() => {
        if (secretIntro) secretIntro.style.display = "none";
        if (secretWorkspace) secretWorkspace.classList.remove("is-hidden");
        if (secretEnvelopeBtn) {
          secretEnvelopeBtn.classList.remove("is-open", "is-ready");
          secretEnvelopeBtn.classList.add("is-locked");
          secretEnvelopeBtn.setAttribute("aria-expanded", "false");
          secretEnvelopeBtn.setAttribute("aria-disabled", "true");
        }
        dialEls.forEach((_, idx) => updateDialUI(idx, "up"));
      }, 550);
    }, 2300);
  }

  const catchStage = document.getElementById("catchStage");
  const catchIntro = document.getElementById("catchIntro");
  const catchProgress = document.getElementById("catchProgress");
  const catchField = document.getElementById("catchField");
  const TARGET_STARS = 10;

  let catchStarted = false;
  let caughtCount = 0;
  let catchFinished = false;
  let spawnTimer = null;

  function spawnFallingStar() {
    if (!catchField || catchFinished) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "falling-star";
    btn.setAttribute("aria-label", "نجمة");

    const size = Math.round(Math.random() * 14 + 38);
    btn.appendChild(createMiniStarSvg(size));

    const leftPct = Math.random() * 82 + 9;
    const fallDur = (Math.random() * 1.6 + 3.2).toFixed(2);
    btn.style.left = `${leftPct}%`;
    btn.style.setProperty("--fall-dur", `${fallDur}s`);

    btn.addEventListener("click", () => {
      if (catchFinished) return;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      spawnDenseMiniStars(cx, cy, 32, 140);
      btn.remove();

      caughtCount += 1;
      if (catchProgress) catchProgress.textContent = `${caughtCount} / ${TARGET_STARS}`;

      if (caughtCount >= TARGET_STARS) {
        catchFinished = true;
        clearInterval(spawnTimer);
        catchField.innerHTML = "";
        triggerAllFoundMiniBurst(window.innerWidth * 0.5, window.innerHeight * 0.5);

        setTimeout(() => {
          catchStage.classList.add("fade-out");
          setTimeout(() => {
            catchStage.classList.add("is-hidden");
            if (secretStage) {
              secretStage.classList.remove("is-hidden");
              startSecretStage();
            }
          }, 650);
        }, 1600);
      }
    });

    catchField.appendChild(btn);
    setTimeout(() => {
      if (btn.isConnected) btn.remove();
    }, (parseFloat(fallDur) + 0.3) * 1000);
  }

  function startCatchGame() {
    if (catchStarted || !catchStage) return;
    catchStarted = true;
    caughtCount = 0;
    catchFinished = false;

    if (catchProgress) catchProgress.textContent = `0 / ${TARGET_STARS}`;
    if (catchIntro) catchIntro.classList.remove("hide");

    setTimeout(() => {
      if (catchIntro) catchIntro.classList.add("hide");
      if (catchProgress) catchProgress.classList.remove("is-hidden");

      spawnFallingStar();
      spawnTimer = setInterval(() => {
        if (catchFinished) {
          clearInterval(spawnTimer);
          return;
        }
        spawnFallingStar();
      }, 750);
    }, 2400);
  }

  const board = document.getElementById("matchBoard");
  const linesSvg = document.getElementById("matchLines");
  const progressEl = document.getElementById("matchProgress");
  if (!board || !linesSvg) return;

  const items = Array.from(board.querySelectorAll(".match-item"));
  let selectedLeft = null;
  let selectedRight = null;
  const matchedPairs = [];

  function drawLine(leftBtn, rightBtn) {
    const boardRect = board.getBoundingClientRect();
    const lRect = leftBtn.getBoundingClientRect();
    const rRect = rightBtn.getBoundingClientRect();

    const x1 = lRect.right - boardRect.left;
    const y1 = lRect.top + lRect.height / 2 - boardRect.top;
    const x2 = rRect.left - boardRect.left;
    const y2 = rRect.top + rRect.height / 2 - boardRect.top;

    const svgNS = "http://www.w3.org/2000/svg";
    const line = document.createElementNS(svgNS, "line");
    line.setAttribute("x1", String(x1));
    line.setAttribute("y1", String(y1));
    line.setAttribute("x2", String(x2));
    line.setAttribute("y2", String(y2));
    line.classList.add("match-connector");
    linesSvg.appendChild(line);
  }

  window.redrawMatchLines = () => {
    linesSvg.innerHTML = "";
    matchedPairs.forEach(([lBtn, rBtn]) => drawLine(lBtn, rBtn));
  };

  window.addEventListener("resize", () => window.redrawMatchLines());

  function clearSelection() {
    if (selectedLeft) selectedLeft.classList.remove("selected");
    if (selectedRight) selectedRight.classList.remove("selected");
    selectedLeft = null;
    selectedRight = null;
  }

  function flashWrong(a, b) {
    [a, b].forEach((el) => {
      if (!el) return;
      el.classList.remove("wrong");
      void el.offsetWidth;
      el.classList.add("wrong");
      setTimeout(() => el.classList.remove("wrong"), 450);
    });
  }

  function checkPair() {
    if (!selectedLeft || !selectedRight) return;

    const lBtn = selectedLeft;
    const rBtn = selectedRight;

    if (lBtn.dataset.id === rBtn.dataset.id) {
      lBtn.classList.remove("selected");
      rBtn.classList.remove("selected");
      lBtn.classList.add("matched");
      rBtn.classList.add("matched");
      lBtn.disabled = true;
      rBtn.disabled = true;

      matchedPairs.push([lBtn, rBtn]);
      drawLine(lBtn, rBtn);

      if (progressEl) progressEl.textContent = `${matchedPairs.length} / 5`;

      const rRect = rBtn.getBoundingClientRect();
      spawnDenseMiniStars(rRect.left + rRect.width / 2, rRect.top + rRect.height / 2, 24, 120);

      selectedLeft = null;
      selectedRight = null;

      if (matchedPairs.length === 5) {
        triggerAllFoundMiniBurst(window.innerWidth * 0.5, window.innerHeight * 0.5);

        const matchStageEl = document.getElementById("matchStage");
        const memoryStageEl = document.getElementById("memoryStage");
        if (matchStageEl && memoryStageEl) {
          setTimeout(() => {
            matchStageEl.classList.add("fade-out");
            setTimeout(() => {
              matchStageEl.classList.add("is-hidden");
              memoryStageEl.classList.remove("is-hidden");
            }, 600);
          }, 1500);
        }
      }
    } else {
      flashWrong(lBtn, rBtn);
      clearSelection();
    }
  }

  items.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled || btn.classList.contains("matched")) return;

      if (btn.dataset.side === "left") {
        if (selectedLeft) selectedLeft.classList.remove("selected");
        selectedLeft = btn;
        btn.classList.add("selected");
      } else {
        if (selectedRight) selectedRight.classList.remove("selected");
        selectedRight = btn;
        btn.classList.add("selected");
      }

      if (selectedLeft && selectedRight) {
        checkPair();
      }
    });
  });

  const memoryGrid = document.getElementById("memoryGrid");
  const memoryProgress = document.getElementById("memoryProgress");
  if (memoryGrid) {
    const pairs = [
      { id: "1", image: "https://i.ibb.co/4ZxfWXsV/IMG-4594.jpg", alt: "القطوة", text: "بنتنا" },
      { id: "2", image: "https://i.ibb.co/DDY9f5L2/2-BFA69-BA-2-AF9-4-BC9-8-EAC-BCE8-C93-C730-A.jpg", alt: "طلعة", text: "اول طلعة" },
      { id: "3", image: "https://i.ibb.co/21C4RZ0J/IMG-6219.jpg", alt: "لنا", text: "زعل ورضى" },
      { id: "4", image: "https://i.ibb.co/35HQmjLH/IMG-7383.jpg", alt: "لها", text: "هلقلقلقلق" }
    ];

    if (memoryProgress) memoryProgress.textContent = `0 / ${pairs.length}`;

    const cardsData = [];
    pairs.forEach((p) => {
      cardsData.push({ pairId: p.id, kind: "image", src: p.image, alt: p.alt });
      cardsData.push({ pairId: p.id, kind: "text", label: p.text });
    });

    for (let i = cardsData.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cardsData[i], cardsData[j]] = [cardsData[j], cardsData[i]];
    }

    let firstCard = null;
    let lockDeck = false;
    let matchedGroups = 0;

    function renderCardFace(cardEl, data, show) {
      cardEl.innerHTML = "";
      if (!show) {
        cardEl.textContent = "·";
        return;
      }
      if (data.kind === "image") {
        const img = document.createElement("img");
        img.src = data.src;
        img.alt = data.alt;
        img.className = "memory-card-img";
        cardEl.appendChild(img);
      } else {
        const span = document.createElement("span");
        span.className = "memory-card-text";
        span.textContent = data.label;
        cardEl.appendChild(span);
      }
    }

    cardsData.forEach((data) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "memory-card";
      card.dataset.pairId = data.pairId;
      renderCardFace(card, data, false);

      card.addEventListener("click", () => {
        if (lockDeck || card.classList.contains("revealed") || card.classList.contains("matched")) return;

        card.classList.add("revealed");
        renderCardFace(card, data, true);

        if (!firstCard) {
          firstCard = card;
          return;
        }

        if (firstCard.dataset.pairId === card.dataset.pairId) {
          firstCard.classList.remove("revealed");
          card.classList.remove("revealed");
          firstCard.classList.add("matched");
          card.classList.add("matched");
          firstCard.disabled = true;
          card.disabled = true;
          firstCard = null;

          matchedGroups += 1;
          if (memoryProgress) memoryProgress.textContent = `${matchedGroups} / ${pairs.length}`;

          const rect = card.getBoundingClientRect();
          spawnDenseMiniStars(rect.left + rect.width / 2, rect.top + rect.height / 2, 36, 150);

          if (matchedGroups === pairs.length) {
            triggerAllFoundMiniBurst(window.innerWidth * 0.5, window.innerHeight * 0.5);

            const memoryStageEl = document.getElementById("memoryStage");
            if (memoryStageEl && catchStage) {
              setTimeout(() => {
                memoryStageEl.classList.add("fade-out");
                setTimeout(() => {
                  memoryStageEl.classList.add("is-hidden");
                  catchStage.classList.remove("is-hidden");
                  startCatchGame();
                }, 650);
              }, 1600);
            }
          }
        } else {
          lockDeck = true;
          const prev = firstCard;
          prev.classList.add("wrong");
          card.classList.add("wrong");

          setTimeout(() => {
            prev.classList.remove("revealed", "wrong");
            card.classList.remove("revealed", "wrong");
            renderCardFace(prev, prev._cardData, false);
            renderCardFace(card, card._cardData, false);
            firstCard = null;
            lockDeck = false;
          }, 750);
        }
      });

      card._cardData = data;
      memoryGrid.appendChild(card);
    });
  }
})();

(() => {
  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  if (!bgMusic || !musicToggle) return;

  const BASE_VOLUME = 0.2;
  const FINALE_VOLUME = 0.34;
  let userMuted = false;
  let fadeTimer = null;

  function fadeVolumeTo(target, durationMs = 1400) {
    clearInterval(fadeTimer);
    const start = bgMusic.volume;
    const steps = Math.max(1, Math.round(durationMs / 60));
    const delta = (target - start) / steps;
    let currentStep = 0;

    fadeTimer = setInterval(() => {
      currentStep += 1;
      const nextVol = currentStep >= steps ? target : start + delta * currentStep;
      bgMusic.volume = Math.max(0, Math.min(1, nextVol));
      if (currentStep >= steps) clearInterval(fadeTimer);
    }, 60);
  }

  function syncToggleUI() {
    const playing = !bgMusic.paused;
    musicToggle.textContent = playing ? "♪" : "✕";
    musicToggle.classList.toggle("is-muted", !playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
  }

  async function tryPlayMusic(targetVol = BASE_VOLUME) {
    if (userMuted) return;
    try {
      if (bgMusic.paused) {
        bgMusic.volume = 0;
        await bgMusic.play();
      }
      fadeVolumeTo(targetVol, 1200);
      syncToggleUI();
    } catch (_) {
      syncToggleUI();
    }
  }

  function unlockOnFirstInteraction() {
    tryPlayMusic(BASE_VOLUME);
    document.removeEventListener("pointerdown", unlockOnFirstInteraction);
    document.removeEventListener("keydown", unlockOnFirstInteraction);
  }

  document.addEventListener("pointerdown", unlockOnFirstInteraction, { once: true });
  document.addEventListener("keydown", unlockOnFirstInteraction, { once: true });

  musicToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (bgMusic.paused) {
      userMuted = false;
      tryPlayMusic(BASE_VOLUME);
    } else {
      userMuted = true;
      clearInterval(fadeTimer);
      bgMusic.pause();
      syncToggleUI();
    }
  });

  const finaleStage = document.getElementById("finaleStage");
  if (finaleStage) {
    const observer = new MutationObserver(() => {
      if (!finaleStage.classList.contains("is-hidden") && !bgMusic.paused && !userMuted) {
        fadeVolumeTo(FINALE_VOLUME, 1800);
      }
    });
    observer.observe(finaleStage, { attributes: true, attributeFilter: ["class"] });
  }

  syncToggleUI();
})();
