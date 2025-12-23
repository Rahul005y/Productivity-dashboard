let allElems = document.querySelectorAll(".elem")
let allfullelems = document.querySelectorAll(".fullelem")
let allBack = document.querySelectorAll(".back")

// todo list
const form = document.querySelector("#todoForm");
const titleInput = document.querySelector(".inputbox1");
const detailInput = document.querySelector("textarea");
const importantInput = document.querySelector(".inputbox2");
const alltask = document.querySelector(".alltask");

let motivationquote = document.querySelector(".motivation2 h1");
let author = document.querySelector(".authornam h2");



let apikey = "7ec7306ff2e65597e809d454f0f94db6";

// Search
let cityInput = document.querySelector("#cityInput");
let searchBtn = document.querySelector("#searchBtn");

// Header
let timeEl = document.querySelector("#time");
let cityNameEl = document.querySelector("#cityname");

// Weather info
let tempEl = document.querySelector("#temp");
let weatherEl = document.querySelector("#maisam");
let precipEl = document.querySelector("#precipitation");
let humidityEl = document.querySelector("#humidity");
let windEl = document.querySelector("#wind");

let header = document.querySelector("header");

//Pomodoro
const timeDisplay = document.querySelector("#pomoTime");
const startBtn = document.querySelector(".start-timer");
const pauseBtn = document.querySelector(".pause-timer");
const restartBtn = document.querySelector(".restart-timer");






allElems.forEach(function(elem) {
    elem.addEventListener("click", function () {
        allfullelems[elem.id].style.display="block"
    })
});

allBack.forEach(function(back){
    back.addEventListener("click" ,function(){
      allfullelems[back.id].style.display="none"
    })
})




// Load todos from localStorage
let todos = JSON.parse(localStorage.getItem("todo")) || [];

renderTasks();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (titleInput.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  let todoObj = {
    title: titleInput.value,
    detail: detailInput.value,
    important: importantInput.checked
  };

  todos.push(todoObj);
  localStorage.setItem("todo", JSON.stringify(todos));

  titleInput.value = "";
  detailInput.value = "";
  importantInput.checked = false;

  renderTasks();
});

// Render tasks
function renderTasks() {
  alltask.innerHTML = "";

  todos.forEach((task, index) => {
    let div = document.createElement("div");
    div.className = "task";

    if (task.important) {
      div.style.borderLeft = "6px solid red";
    }

    let info = document.createElement("div");
    info.className = "info";

    let h5 = document.createElement("h5");
    h5.textContent = task.title;

    let p = document.createElement("p");
    p.textContent = task.detail;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      todos.splice(index, 1);
      localStorage.setItem("todo", JSON.stringify(todos));
      renderTasks();
    });

    info.append(h5, p);
    div.append(info, deleteBtn);
    alltask.append(div);
  });
}

const planner = document.querySelector(".day-planner");


const hours = Array.from({ length: 18 }, (_, i) => ({
  label: `${6 + i}:00 - ${7 + i}:00`,
  index: i
}));


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


hours.forEach(({ label, index }) => {
  const row = document.createElement("div");
  row.className = "day-planner-time";

  const time = document.createElement("p");
  time.textContent = label;

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Write task...";
  input.value = tasks[index] || "";

  // Save on typing
  input.addEventListener("input", () => {
    tasks[index] = input.value;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  });

  row.append(time, input);
  planner.appendChild(row);
});




async function motivationFetch() {
  try {
    const res = await fetch("https://type.fit/api/quotes");
    const data = await res.json();

    // pick random quote
    const random = data[Math.floor(Math.random() * data.length)];

    motivationquote.textContent = `"${random.text}"`;
    author.textContent = `— ${random.author || "Unknown"}`;

  } catch (error) {
    console.error("Error fetching motivation:", error);
    motivationquote.textContent = "Stay positive 💪";
    author.textContent = "";
  }
}

motivationFetch();


let totalTime = 25 * 60;
let timer = null;
let isRunning = false;

function updateDisplay() {
  let min = Math.floor(totalTime / 60);
  let sec = totalTime % 60;

  timeDisplay.textContent =
    String(min).padStart(2, "0") + ":" +
    String(sec).padStart(2, "0");
}

startBtn.addEventListener("click", () => {
  if (isRunning) return;
  isRunning = true;

  timer = setInterval(() => {
    if (totalTime > 0) {
      totalTime--;
      updateDisplay();
    } else {
      clearInterval(timer);
      isRunning = false;
      alert("Pomodoro Complete 🍅");
    }
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
});

restartBtn.addEventListener("click", () => {
  clearInterval(timer);
  totalTime = 25 * 60;
  isRunning = false;
  updateDisplay();
});

updateDisplay();




// ==================fetch weather f ==================

function updateTime() {
  let now = new Date();

  let day = now.toLocaleDateString("en-US", { weekday: "long" });
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  timeEl.innerHTML = `${day}<br>${hours}:${minutes}:${seconds} ${ampm}`;
}

updateTime();
setInterval(updateTime, 1000);




// ================== WEATHER FUNCTION ==================
async function getweather(city) {
  try {
    let response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&appid=${apikey}&units=metric`
    );

    let res = await response.json();

    tempEl.textContent = `${Math.round(res.main.temp)}°C`;
    weatherEl.textContent = res.weather[0].description;
    humidityEl.textContent = `Humidity: ${res.main.humidity}%`;
    windEl.textContent = `Wind: ${Math.round(res.wind.speed * 3.6)} km/h`;
    cityNameEl.textContent = res.name;

    let rain = res.rain?.["1h"] || 0;
    precipEl.textContent = `Precipitation: ${rain}%`;

    setWeatherBackground(res.weather[0].main);
  } catch (error) {
    console.error("Weather API error:", error);
  }
}

searchBtn.addEventListener("click", () => {
  let city = cityInput.value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  getweather(city);
  cityInput.value = "";
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

getweather();




const dailyInput = document.querySelector("#dailyInput");
const addDailyBtn = document.querySelector("#addDailyBtn");
const dailyList = document.querySelector(".daily-list");


let dailyGoals = JSON.parse(localStorage.getItem("dailyGoals")) || [];

renderDailyGoals();

addDailyBtn.addEventListener("click", () => {
  
if (dailyInput.value.trim() === "") {
  alert("Please enter your goal");
  return;
}

  dailyGoals.push({
    text: dailyInput.value,
    done: false
  });

  localStorage.setItem("dailyGoals", JSON.stringify(dailyGoals));
  dailyInput.value = "";
  renderDailyGoals();
});

function renderDailyGoals() {
  dailyList.innerHTML = "";

  dailyGoals.forEach((goal, index) => {
    let div = document.createElement("div");
    div.className = "daily-goal";
    if (goal.done) div.classList.add("done");

    let p = document.createElement("p");
    p.textContent = goal.text;

    let completeBtn = document.createElement("button");
    completeBtn.textContent = goal.done ? "Undo" : "Done";

    completeBtn.addEventListener("click", () => {
      dailyGoals[index].done = !dailyGoals[index].done;
      localStorage.setItem("dailyGoals", JSON.stringify(dailyGoals));
      renderDailyGoals();
    });

    div.append(p, completeBtn);
    dailyList.append(div);
  });
}




let root = document.documentElement;
let theme = document.querySelector("#theme");

let flag = 0;

theme.addEventListener("click", function () {

  if (flag === 0) {
    // Theme 1 (Blue)
    root.style.setProperty("--pri", "#234C6A");
    root.style.setProperty("--sec", "#1B3C53");
    root.style.setProperty("--tri1", "#452829");
    root.style.setProperty("--tri2", "#7B542F");

    flag = 1;
  } 
  else if (flag === 1) {
    // Theme 2 (Light)
    root.style.setProperty("--pri", "#ffffff");
    root.style.setProperty("--sec", "#f2f2f2");
    root.style.setProperty("--tri1", "#333");
    root.style.setProperty("--tri2", "#000");

    flag = 2;
  } 
  else if (flag === 2) {
    // Theme 3 (Dark)
    root.style.setProperty("--pri", "#0F172A");
    root.style.setProperty("--sec", "#1E293B");
    root.style.setProperty("--tri1", "#334155");
    root.style.setProperty("--tri2", "#E5E7EB");

    flag = 0; // back to first theme
  }
});
