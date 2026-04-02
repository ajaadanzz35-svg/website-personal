// config firebase (ISI PUNYA LO)
const firebaseConfig = {
  apiKey: "ISI",
  authDomain: "ISI",
  databaseURL: "ISI",
  projectId: "ISI",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

let count = 0;
let level = 1;
let exp = 0;
let username = localStorage.getItem("username") || "Guest";
let scores = JSON.parse(localStorage.getItem("scores")) || [];

document.getElementById("username").value = username;

function saveUser() {
  username = document.getElementById("username").value || "Guest";
  localStorage.setItem("username", username);
  alert("Login sebagai " + username);
}

function klik() {
  count++;
  exp += 10;

  // naik level
  if (exp >= 100) {
    level++;
    exp = 0;
  }

  document.getElementById("counter").innerText = count;
  document.getElementById("level").innerText = level;
  document.getElementById("exp").style.width = exp + "%";

  saveScore();

  // efek suara beda
  let sound = document.getElementById("sound");
  sound.playbackRate = 1 + (level * 0.1);
  sound.currentTime = 0;
  sound.play();

  // efek tombol brutal
  document.body.style.animation = "shake 0.2s";
  setTimeout(() => document.body.style.animation = "", 200);
}

function saveScore() {
  if (!username) return;
  db.ref("score/" + username).set({
    name: username,
    score:cout
  })
}

function updateLeaderboard() {
  let list = document.getElementById("leaderboard");
  list.innerHTML = "";

  scores.forEach(s => {
    let li = document.createElement("li");
    li.innerText = s.name + " - " + s.score;
    list.appendChild(li);
  });
}

updateLeaderboard();

function loadLeaderboard() {
  db.ref("scores").on("value", snapshot => {
    let data = snapshot.val();
    let list = document.getElementById("leaderboard");

    list.innerHTML = "";

    let arr = Object.values(data || {});
    arr.sort((a, b) => b.score - a.score);

    arr.slice(0, 5).forEach(s => {
      let li = document.createElement("li");
      li.innerText = s.name + " - " + s.score;
      list.appendChild(li);
    });
  });
}

loadLeaderboard();