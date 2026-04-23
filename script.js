let display = document.getElementById("display");
let history = document.getElementById("history");
let memory = 0;
let chart;

// Basic
function append(val) { display.value += val; }
function clearDisplay() { display.value = ""; }
function deleteLast() { display.value = display.value.slice(0, -1); }

function calculate() {
  try {
    let result = eval(display.value);
    addHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

// Scientific
function applyFunc(func) {
  let val = parseFloat(display.value);
  if (isNaN(val)) return;
  display.value = Math[func](val);
}

function square() {
  display.value = Math.pow(display.value, 2);
}

function factorial() {
  let n = parseInt(display.value);
  let fact = 1;
  for (let i = 1; i <= n; i++) fact *= i;
  display.value = fact;
}

// History
function addHistory(entry) {
  let li = document.createElement("li");
  li.textContent = entry;
  li.onclick = () => display.value = entry.split("=")[0];
  history.prepend(li);
}

// Memory
function memoryAdd() { memory += parseFloat(display.value) || 0; }
function memorySub() { memory -= parseFloat(display.value) || 0; }
function memoryRecall() { display.value = memory; }
function memoryClear() { memory = 0; }

// Theme
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}

// Voice
function startVoice() {
  let recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.onresult = e => display.value = e.results[0][0].transcript;
  recognition.start();
}

// Graph
function showGraph() {
  let input = display.value;
  let x = [], y = [];

  for (let i = -10; i <= 10; i++) {
    x.push(i);
    try {
      y.push(eval(input.replace(/x/g, i)));
    } catch {
      y.push(0);
    }
  }

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "line",
    data: {
      labels: x,
      datasets: [{ label: "Graph", data: y }]
    }
  });
}

// AI
function solveAI() {
  let input = display.value;
  let output = document.getElementById("ai-output");

  try {
    let result = eval(input);
    output.innerText = `Answer: ${result}`;
  } catch {
    output.innerText = "Invalid Expression";
  }
}