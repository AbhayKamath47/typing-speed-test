const quotes = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing is a useful skill in the digital age.",
  "Practice makes perfect when learning to type fast.",
  "Code is like humor. When you have to explain it, it's bad.",
  "Hello my name is Abhay and I am from Dubai."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const startBtn = document.getElementById("startBtn");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const personalBestEl = document.getElementById("personalBest");
const themeToggle = document.getElementById("themeToggle");

let quote = "";
let startTime;
let backspaceCount = 0;

function loadQuote() {
  quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.innerHTML = "";
  quote.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteEl.appendChild(span);
  });
}

function startTest() {
  inputEl.value = "";
  backspaceCount = 0;
  inputEl.disabled = false;
  inputEl.focus();
  startTime = new Date();
  loadQuote();
}

function endTest() {
  const timeTaken = (new Date() - startTime) / 1000;
  const words = inputEl.value.trim().split(/\s+/).length;
  const wpm = Math.round((words / timeTaken) * 60);

  const quoteText = quote;
  const typedText = inputEl.value;
  let correct = 0;

  for (let i = 0; i < typedText.length; i++) {
    if (typedText[i] === quoteText[i]) correct++;
  }

  const accuracy = Math.round((correct / quoteText.length) * 100);

  wpmEl.textContent = `WPM: ${wpm}`;
  accuracyEl.textContent = `Accuracy: ${accuracy}%`;

  const best = localStorage.getItem("bestWPM");
  if (!best || wpm > best) {
    localStorage.setItem("bestWPM", wpm);
    personalBestEl.textContent = `Personal Best: ${wpm} WPM`;
  } else {
    personalBestEl.textContent = `Personal Best: ${best} WPM`;
  }

  inputEl.disabled = true;
}

inputEl.addEventListener("input", () => {
  const typed = inputEl.value;
  const spanEls = quoteEl.querySelectorAll("span");

  if (event.inputType === "deleteContentBackward") {
    backspaceCount++;
  }

  let correctSoFar = 0;

  spanEls.forEach((span, idx) => {
    const char = typed[idx];

    if (char == null) {
      span.classList.remove("correct", "wrong");
    } else if (char === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("wrong");
      correctSoFar++;
    } else {
      span.classList.add("wrong");
      span.classList.remove("correct");
    }
  });

  if (typed === quote) {
    endTest();
  }
});

startBtn.addEventListener("click", startTest);

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

window.onload = () => {
  const best = localStorage.getItem("bestWPM");
  if (best) {
    personalBestEl.textContent = `Personal Best: ${best} WPM`;
  }
};
