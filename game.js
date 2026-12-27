const STORAGE_KEY = "makmal_math_tahun5_v1";
let progress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

let currentChapterIndex = 0;
let currentMode = "guided"; // "guided" (10 langkah) | "quiz" (20 soalan)
let currentQuestionIndex = 0;
let answered = false;

const chapterSelect = document.getElementById("chapterSelect");
const tabGuided = document.getElementById("tabGuided");
const tabQuiz = document.getElementById("tabQuiz");
const cardArea = document.getElementById("cardArea");

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  renderDropdown();
}

function getChapterScore(chId) {
  const data = progress[chId] || { guided: {}, quiz: {} };
  const gCount = Object.values(data.guided).filter(Boolean).length;
  const qCount = Object.values(data.quiz).filter(Boolean).length;
  return { gCount, qCount, total: gCount + qCount };
}

function renderDropdown() {
  chapterSelect.innerHTML = "";
  CHAPTERS.forEach((ch, idx) => {
    const { total } = getChapterScore(ch.id);
    const maxTotal = ch.guided.length + ch.quiz.length;
    const icon = total === maxTotal ? "✅" : "📘";
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${icon} ${ch.title} (${total}/${maxTotal})`;
    if (idx === currentChapterIndex) opt.selected = true;
    chapterSelect.appendChild(opt);
  });
}

function renderQuestion() {
  answered = false;
  const ch = CHAPTERS[currentChapterIndex];
  const list = currentMode === "guided" ? ch.guided : ch.quiz;

  if (currentQuestionIndex >= list.length) {
    const { gCount, qCount } = getChapterScore(ch.id);
    const score = currentMode === "guided" ? gCount : qCount;
    cardArea.innerHTML = `
      <div class="summary-box">
        <h2>🎉 Tahniah! Bahagian Tamat</h2>
        <p>Skor anda untuk ${currentMode === "guided" ? "Tahap 1: Belajar Berpandu" : "Tahap 2: Kuiz Bab"}: <strong>${score} / ${list.length}</strong></p>
        <button class="next-btn" onclick="restartSection()">Ulang Semula Bahagian Ini</button>
      </div>
    `;
    return;
  }

  const item = list[currentQuestionIndex];
  const label = currentMode === "guided"
    ? `Langkah Nota & Latihan ${currentQuestionIndex + 1} daripada ${list.length}`
    : `Soalan Kuiz ${currentQuestionIndex + 1} daripada ${list.length}`;

  let stepsHtml = "";
  if (item.steps && item.steps.length > 0 && currentMode === "guided") {
    stepsHtml = `
      <div class="steps-box">
        <h4>💡 Nota & Langkah Penyelesaian:</h4>
        <ol>${item.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      </div>
    `;
  }

  cardArea.innerHTML = `
    <div class="step-badge">${label}</div>
    <h2 class="question-title">${item.question}</h2>
        ${typeof getVisualSVG === "function" ? getVisualSVG(ch.id, currentMode, currentQuestionIndex) : ""}
    ${item.formula ? `<div class="formula-box">${item.formula}</div>` : ""}
    ${stepsHtml}
    <div class="options-grid">
      ${item.options.map((opt, i) => `
        <button class="option-btn" data-index="${i}">${opt}</button>
      `).join("")}
    </div>
    <div id="feedbackContainer"></div>
  `;

  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => handleAnswer(parseInt(btn.dataset.index, 10)));
  });
}

function handleAnswer(selectedIdx) {
  if (answered) return;
  answered = true;

  const ch = CHAPTERS[currentChapterIndex];
  const list = currentMode === "guided" ? ch.guided : ch.quiz;
  const item = list[currentQuestionIndex];
  const isCorrect = selectedIdx === item.answer;

  if (!progress[ch.id]) progress[ch.id] = { guided: {}, quiz: {} };
  if (isCorrect) {
    progress[ch.id][currentMode][currentQuestionIndex] = true;
    saveProgress();
  }

  document.querySelectorAll(".option-btn").forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.answer) btn.classList.add("correct");
    else if (idx === selectedIdx && !isCorrect) btn.classList.add("wrong");
  });

  const feedbackContainer = document.getElementById("feedbackContainer");
  feedbackContainer.innerHTML = `
    <div class="feedback-bar">
      <div>
        <strong>${isCorrect ? "✅ Tepat sekali!" : "❌ Kurang tepat."}</strong>
        <div style="font-size:0.88rem; color:#cbd5e1; margin-top:4px;">${item.explanation || ""}</div>
      </div>
      <button class="next-btn" onclick="nextQuestion()">Seterusnya →</button>
    </div>
  `;
}

function nextQuestion() {
  currentQuestionIndex++;
  renderQuestion();
}

function restartSection() {
  currentQuestionIndex = 0;
  renderQuestion();
}

chapterSelect.addEventListener("change", (e) => {
  currentChapterIndex = parseInt(e.target.value, 10);
  currentQuestionIndex = 0;
  renderQuestion();
});

tabGuided.addEventListener("click", () => {
  currentMode = "guided";
  currentQuestionIndex = 0;
  tabGuided.classList.add("active");
  tabQuiz.classList.remove("active");
  renderQuestion();
});

tabQuiz.addEventListener("click", () => {
  currentMode = "quiz";
  currentQuestionIndex = 0;
  tabQuiz.classList.add("active");
  tabGuided.classList.remove("active");
  renderQuestion();
});

renderDropdown();
renderQuestion();
