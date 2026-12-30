const ROWS = 6;
const COLS = 5;

let secret = "";

let currentRow = 0;
let currentGuess = "";
let gameOver = false;
let busy = false;
const SAVE_KEY = "tebakKataSave";
let guesses = [];

const boardEl = document.getElementById("board");
const keyboardEl = document.getElementById("keyboard");
const messageEl = document.getElementById("message");
const restartEl = document.getElementById("restart");
const shareEl = document.getElementById("share");
const helpEl = document.getElementById("help");
const modalEl = document.getElementById("modal");
const closeHelpEl = document.getElementById("close-help");
const SEEN_KEY = "kataSogaSeenHelp";

function openHelp() {
  modalEl.hidden = false;
}

function closeHelp() {
  modalEl.hidden = true;
  helpEl.blur();
  closeHelpEl.blur();
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch (e) {}
}

helpEl.addEventListener("click", openHelp);
closeHelpEl.addEventListener("click", closeHelp);
modalEl.addEventListener("click", (e) => {
  if (e.target === modalEl) closeHelp();
});

const meaningBtnEl = document.getElementById("meaning-btn");
const meaningModalEl = document.getElementById("meaning-modal");

function openMeaning() {
  const m = MEANINGS[secret];
  if (!m) return;
  document.getElementById("meaning-word").textContent = secret.toUpperCase();
  document.getElementById("meaning-en").textContent = m.en;
  document.getElementById("meaning-id").textContent = m.id;
  meaningModalEl.hidden = false;
}

function closeMeaning() {
  meaningModalEl.hidden = true;
  document.getElementById("close-meaning").blur();
  meaningBtnEl.blur();
}

meaningBtnEl.addEventListener("click", openMeaning);
document
  .getElementById("close-meaning")
  .addEventListener("click", closeMeaning);
meaningModalEl.addEventListener("click", (e) => {
  if (e.target === meaningModalEl) closeMeaning();
});

function buildBoard() {
  for (let r = 0; r < ROWS; r++) {
    const row = document.createElement("div");
    row.className = "row";
    for (let c = 0; c < COLS; c++) {
      const title = document.createElement("div");
      title.className = "tile";
      row.appendChild(title);
    }
    boardEl.appendChild(row);
  }
}

const KEY_ROWS = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];

function makeKey(label, extra) {
  const btn = document.createElement("button");
  btn.className = "key" + (extra ? " " + extra : "");
  btn.textContent = label === "hapus" ? "⌫" : label;
  btn.dataset.key = label;
  return btn;
}

function buildKeyboard() {
  KEY_ROWS.forEach((letters, i) => {
    const row = document.createElement("div");
    row.className = "kb-row";
    if (i === 2) row.appendChild(makeKey("enter", "wide"));
    for (const ch of letters) row.appendChild(makeKey(ch));
    if (i === 2) row.appendChild(makeKey("hapus", "wide"));
    keyboardEl.appendChild(row);
  });
}

buildBoard();
buildKeyboard();

function getTile(row, col) {
  return boardEl.children[row].children[col];
}

function addLetter(ch) {
  if (gameOver || busy || currentGuess.length >= COLS) return;
  const tile = getTile(currentRow, currentGuess.length);
  tile.textContent = ch;
  tile.classList.add("filled");
  tile.classList.remove("pop");
  void tile.offsetWidth;
  tile.classList.add("pop");
  currentGuess += ch;
}

function deleteLetter() {
  if (gameOver || busy || currentGuess.length === 0) return;
  currentGuess = currentGuess.slice(0, -1);
  const tile = getTile(currentRow, currentGuess.length);
  tile.textContent = "";
  tile.classList.remove("filled");
}

const VALID = new Set(WORDS);
ANSWERS.forEach((w) => VALID.add(w));

function showMessage(text) {
  messageEl.textContent = text;
  setTimeout(() => {
    messageEl.textContent = "";
  }, 1800);
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ secret, guesses }));
  } catch (e) {}
}

const USED_KEY = "kataSogaUsed";

function pickSecret() {
  let used = [];
  try {
    used = JSON.parse(localStorage.getItem(USED_KEY)) || [];
  } catch (e) {}
  if (!Array.isArray(used)) used = [];

  let pool = ANSWERS.filter((w) => !used.includes(w));
  if (pool.length === 0) {
    used = [];
    pool = ANSWERS;
  }

  const word = pool[Math.floor(Math.random() * pool.length)];
  used.push(word);
  try {
    localStorage.setItem(USED_KEY, JSON.stringify(used));
  } catch (e) {}
  return word;
}

function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);

    const valid =
      ANSWERS.includes(data.secret) &&
      Array.isArray(data.guesses) &&
      data.guesses.length <= ROWS &&
      data.guesses.every((g) => typeof g === "string" && g.length === COLS);
    if (!valid) return;

    secret = data.secret;
    guesses = data.guesses;

    guesses.forEach((g, r) => {
      const result = evaluate(g);
      for (let i = 0; i < COLS; i++) {
        const tile = getTile(r, i);
        tile.textContent = g[i];
        tile.classList.add("filled", result[i]);
        colorKey(g[i], result[i]);
      }
    });
    currentRow = guesses.length;

    const won = guesses[guesses.length - 1] === secret;
    if (won || guesses.length === ROWS) {
      gameOver = true;
      messageEl.textContent = won
        ? "Kamu menang! 🎉"
        : "Kalah. Katanya: " + secret.toUpperCase();
      showEndButtons();
    }
  } catch (e) {}
}

function shakeRow() {
  if (navigator.vibrate) navigator.vibrate(60);
  const row = boardEl.children[currentRow];
  row.classList.remove("shake");
  void row.offsetWidth;
  row.classList.add("shake");
}

function celeberate(row) {
  for (let i = 0; i < COLS; i++) {
    const tile = getTile(row, i);
    tile.classList.remove("flip");
    tile.style.animationDelay = i * 100 + "ms";
    tile.classList.add("win");
  }
}

function evaluate(guess) {
  const result = Array(COLS).fill("absent");
  const remaining = {};

  for (let i = 0; i < COLS; i++) {
    if (guess[i] === secret[i]) result[i] = "correct";
    else remaining[secret[i]] = (remaining[secret[i]] || 0) + 1;
  }

  for (let i = 0; i < COLS; i++) {
    if (result[i] === "correct") continue;
    if (remaining[guess[i]] > 0) {
      result[i] = "present";
      remaining[guess[i]]--;
    }
  }
  return result;
}

function colorKey(letter, state) {
  const key = keyboardEl.querySelector('[data-key="' + letter + '"]');
  if (key.classList.contains("correct")) return;
  if (key.classList.contains("present") && state === "absent") return;
  key.classList.remove("present", "absent");
  key.classList.add(state);
}

function submitGuess() {
  if (gameOver || busy) return;
  if (currentGuess.length < COLS) {
    showMessage("Huruf kurang");
    shakeRow();
    return;
  }
  if (!VALID.has(currentGuess)) {
    showMessage("Kata tidak ada di daftar");
    shakeRow();
    return;
  }

  const guess = currentGuess;
  const row = currentRow;
  const result = evaluate(guess);
  busy = true;
  guesses.push(guess);
  saveGame();
  for (let i = 0; i < COLS; i++) {
    const tile = getTile(row, i);
    setTimeout(() => {
      tile.classList.add("flip");
      setTimeout(() => tile.classList.add(result[i]), 250);
    }, i * 300);
  }

  setTimeout(
    () => {
      for (let i = 0; i < COLS; i++) colorKey(guess[i], result[i]);
      busy = false;

      if (guess === secret) {
        messageEl.textContent = "Kamu menang! 🎉";
        gameOver = true;
        celeberate(row);
        setTimeout(openMeaning, 1400);
        showEndButtons();
      } else if (row === ROWS - 1) {
        messageEl.textContent = "Kalah. Katanya: " + secret.toUpperCase();
        gameOver = true;
        celeberate(row);
        showEndButtons();
        setTimeout(openMeaning, 600);
      }
    },
    COLS * 300 + 200
  );

  currentRow++;
  currentGuess = "";
}

function newGame() {
  secret = pickSecret();
  guesses = [];
  saveGame();
  currentRow = 0;
  currentGuess = "";
  gameOver = false;
  busy = false;
  messageEl.textContent = "";
  restartEl.hidden = true;
  meaningBtnEl.hidden = true;
  shareEl.hidden = true;
  boardEl.innerHTML = "";
  keyboardEl.innerHTML = "";
  buildBoard();
  buildKeyboard();
}

function showEndButtons() {
  restartEl.hidden = false;
  shareEl.hidden = false;
  meaningBtnEl.hidden = false;
}

function buildShareText() {
  const icons = { correct: "🟩", present: "🟨", absent: "🟫" };
  const won = guesses[guesses.length - 1] === secret;
  const score = won ? guesses.length : "X";
  const lines = guesses.map((g) =>
    evaluate(g)
      .map((s) => icons[s])
      .join("")
  );
  return "Kata Soga " + score + "/" + ROWS + "\n" + lines.join("\n");
}

async function shareResult() {
  try {
    await navigator.clipboard.writeText(buildShareText());
    shareEl.textContent = "Disalin!";
  } catch (e) {
    shareEl.textContent = "Gagal menyalin";
  }
  setTimeout(() => {
    shareEl.textContent = "Bagikan";
  }, 1500);
}
shareEl.addEventListener("click", shareResult);

restartEl.addEventListener("click", newGame);
function handleKey(key) {
  if (key === "enter") submitGuess();
  else if (key === "hapus") deleteLetter();
  else if (/^[a-z]$/.test(key)) addLetter(key);
}

keyboardEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".key");
  if (btn) handleKey(btn.dataset.key);
});

document.addEventListener("keydown", (e) => {
  if (!modalEl.hidden) {
    if (e.key === "Escape") closeHelp();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Enter") handleKey("enter");
  else if (e.key === "Backspace") handleKey("hapus");
  else handleKey(e.key.toLowerCase());
});

loadGame();

if (!secret) {
  secret = pickSecret();
  guesses = [];
  saveGame();
}

try {
  if (!localStorage.getItem(SEEN_KEY)) openHelp();
} catch (e) {}
