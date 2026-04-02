let coin = localStorage.getItem("coin") || 0;
let level = localStorage.getItem("level") || 1;

updateUI();

function klik() {
  let sound = document.getElementById("clickSound");
  sound.play();

  let gain = 10 * level;
  coin = parseInt(coin) + gain;

  createEffect("+ " + gain);

  if (coin > level * 500) {
    level++;
  }

  save();
  updateUI();
}

function updateUI() {
  document.getElementById("coin").innerText = coin;
  document.getElementById("level").innerText = level;
}

function save() {
  localStorage.setItem("coin", coin);
  localStorage.setItem("level", level);
}

function tukar() {
  if (coin >= 1000) {
    alert("💸 Withdraw sukses (simulasi)");
    coin = 0;
    save();
    updateUI();
  } else {
    alert("❌ Minimal 1000 koin!");
  }
}

function dailyReward() {
  let last = localStorage.getItem("daily");

  if (!last || Date.now() - last > 86400000) {
    coin = parseInt(coin) + 200;
    localStorage.setItem("daily", Date.now());
    alert("🎁 Dapat 200 koin!");
    save();
    updateUI();
  } else {
    alert("⏳ Sudah klaim hari ini!");
  }
}

function createEffect(text) {
  let el = document.createElement("div");
  el.className = "coin-effect";
  el.innerText = text;

  el.style.left = Math.random() * window.innerWidth + "px";
  el.style.top = "50%";

  document.body.appendChild(el);

  setTimeout(() => el.remove(), 1000);
}