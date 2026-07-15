const STORAGE_KEY = "tms-mastered-v1";

const state = {
  series: "ALL",
  index: 0,
  mastered: loadMastered(),
};

function loadMastered() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveMastered() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.mastered));
}

function currentList() {
  return state.series === "ALL"
    ? VERSES
    : VERSES.filter(v => v.series === state.series);
}

function currentVerse() {
  const list = currentList();
  return list[state.index];
}

// --- Series tabs ---
const seriesTabs = document.getElementById("seriesTabs");
const tabDefs = [["ALL", "전체"], ...Object.entries(SERIES_INFO)];
tabDefs.forEach(([key, label]) => {
  const btn = document.createElement("button");
  btn.className = "series-tab" + (key === state.series ? " active" : "");
  btn.textContent = key === "ALL" ? label : `${key}`;
  btn.title = key === "ALL" ? label : label;
  btn.dataset.series = key;
  btn.addEventListener("click", () => {
    state.series = key;
    state.index = 0;
    document.querySelectorAll(".series-tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
  seriesTabs.appendChild(btn);
});

// --- Card elements ---
const cardInner = document.getElementById("cardInner");
const topicText = document.getElementById("topicText");
const referenceTextFront = document.getElementById("referenceTextFront");
const referenceTextBack = document.getElementById("referenceTextBack");
const verseText = document.getElementById("verseText");
const counter = document.getElementById("counter");
const progressFill = document.getElementById("progressFill");
const masteredCheck = document.getElementById("masteredCheck");

function render() {
  const list = currentList();
  if (state.index >= list.length) state.index = 0;
  const v = currentVerse();

  cardInner.classList.remove("flipped");
  topicText.textContent = `${v.series} · ${v.topic}`;
  referenceTextFront.textContent = v.reference;
  referenceTextBack.textContent = v.reference;
  verseText.textContent = v.text;
  counter.textContent = `${state.index + 1} / ${list.length}`;
  masteredCheck.checked = !!state.mastered[verseKey(v)];

  const masteredCount = list.filter(item => state.mastered[verseKey(item)]).length;
  progressFill.style.width = `${(masteredCount / list.length) * 100}%`;
}

function verseKey(v) {
  return `${v.series}:${v.reference}`;
}

cardInner.addEventListener("click", () => {
  cardInner.classList.toggle("flipped");
});

document.getElementById("prevBtn").addEventListener("click", () => {
  const list = currentList();
  state.index = (state.index - 1 + list.length) % list.length;
  render();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  const list = currentList();
  state.index = (state.index + 1) % list.length;
  render();
});

masteredCheck.addEventListener("change", () => {
  const v = currentVerse();
  const key = verseKey(v);
  if (masteredCheck.checked) {
    state.mastered[key] = true;
  } else {
    delete state.mastered[key];
  }
  saveMastered();
  render();
});

// --- Swipe navigation ---
let touchStartX = null;
document.querySelector(".card").addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
});
document.querySelector(".card").addEventListener("touchend", (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) {
    if (dx < 0) document.getElementById("nextBtn").click();
    else document.getElementById("prevBtn").click();
  }
  touchStartX = null;
});

// --- Progress sheet ---
const progressOverlay = document.getElementById("progressOverlay");
const progressList = document.getElementById("progressList");

document.getElementById("progressBtn").addEventListener("click", () => {
  buildProgressList();
  progressOverlay.classList.add("open");
});
document.getElementById("closeProgress").addEventListener("click", () => {
  progressOverlay.classList.remove("open");
});
progressOverlay.addEventListener("click", (e) => {
  if (e.target === progressOverlay) progressOverlay.classList.remove("open");
});

function buildProgressList() {
  progressList.innerHTML = "";
  Object.entries(SERIES_INFO).forEach(([key, label]) => {
    const group = document.createElement("div");
    group.className = "progress-series";
    const seriesVerses = VERSES.filter(v => v.series === key);
    const masteredCount = seriesVerses.filter(v => state.mastered[verseKey(v)]).length;

    const h3 = document.createElement("h3");
    h3.textContent = `${key}. ${label} (${masteredCount}/${seriesVerses.length})`;
    group.appendChild(h3);

    seriesVerses.forEach(v => {
      const row = document.createElement("div");
      row.className = "progress-row";
      const isMastered = !!state.mastered[verseKey(v)];
      row.innerHTML = `<span>${v.topic} — ${v.reference}</span><span class="check">${isMastered ? "✓" : ""}</span>`;
      group.appendChild(row);
    });
    progressList.appendChild(group);
  });
}

// --- Info sheet ---
const infoOverlay = document.getElementById("infoOverlay");
document.getElementById("infoBtn").addEventListener("click", () => {
  infoOverlay.classList.add("open");
});
document.getElementById("closeInfo").addEventListener("click", () => {
  infoOverlay.classList.remove("open");
});
infoOverlay.addEventListener("click", (e) => {
  if (e.target === infoOverlay) infoOverlay.classList.remove("open");
});

// --- Service worker ---
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

render();
