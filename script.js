const referralCodes = [
  { code: "GOODCODE", rarity: "legendary" },
  { code: "TRAVISSCOTT", rarity: "legendary" },
  { code: "MANSOUR", rarity: "legendary" },
  { code: "AJRAM", rarity: "legendary" },
  { code: "20049211", rarity: "epic" },
  { code: "28847118", rarity: "epic" },
  { code: "CODECODE", rarity: "epic" },
  { code: "60426061", rarity: "rare" },
  { code: "76215534", rarity: "rare" },
  { code: "80188769", rarity: "rare" },
  { code: "FULLCODE", rarity: "common" },
  { code: "LUCKCODE", rarity: "common" }
];

const fortuneMessages = {
  common: [
    "🍀 May fortune be with you.",
    "🚀 To the Moon!",
    "💎 Diamond hands.",
    "🎯 Trust your strategy.",
    "⚡ Stay focused.",
    "🌙 Good luck, trader.",
    "🧭 Follow your own path.",
    "🎁 A surprise awaits."
  ],
  rare: [
    "🐂 Bulls are watching.",
    "🛸 Next stop: the moon.",
    "💰 May green candles find you.",
    "🎉 Today might be your lucky day.",
    "⚔️ Brave trader, awaken.",
    "⭐ One more step."
  ],
  epic: [
    "🐉 Dragon Blessing!",
    "👑 The market smiles upon you.",
    "✨ Lucky entry unlocked.",
    "🪙 Fortune has arrived.",
    "🎇 A bright future awaits.",
    "💫 Shine today."
  ],
  legendary: [
    "🌕 Moon Mission Activated!",
    "💰 Infinite Green Candles!",
    "👑 Legendary Fortune!",
    "🐋 Whale Blessing!",
    "🚀 Bull Run Energy!",
    "⚡ Crypto God Mode!",
    "🎰 Jackpot!",
    "💎 Ultimate Diamond Hands!"
  ]
};

const rarityLabels = {
  common: "Common ⭐⭐",
  rare: "Rare ⭐⭐⭐",
  epic: "Epic ⭐⭐⭐⭐",
  legendary: "Legendary ⭐⭐⭐⭐⭐"
};

const orb = document.getElementById("orb");
const statusText = document.getElementById("status");
const codeEl = document.getElementById("code");
const rarityEl = document.getElementById("rarity");
const messageEl = document.getElementById("message");
const spinBtn = document.getElementById("spinBtn");
const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");

let currentCode = "";

function pick(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function weightedPickCode() {
  const pool = [];

  referralCodes.forEach((item) => {
    const weight = item.rarity === "legendary" ? 1 : item.rarity === "epic" ? 3 : item.rarity === "rare" ? 5 : 8;
    for (let i = 0; i < weight; i++) pool.push(item);
  });

  return pick(pool);
}

function revealCode() {
  spinBtn.disabled = true;
  copyBtn.disabled = true;
  currentCode = "";
  codeEl.textContent = "---";
  rarityEl.textContent = "---";
  rarityEl.className = "rarity";
  messageEl.textContent = "Consulting the OKX fortune machine...";
  statusText.textContent = "Opening the fortune gate...";
  orb.classList.add("spinning");

  let ticks = 0;
  const interval = setInterval(() => {
    const preview = pick(referralCodes);
    codeEl.textContent = preview.code;
    ticks += 1;

    if (ticks >= 22) {
      clearInterval(interval);

      const selected = weightedPickCode();
      const message = pick(fortuneMessages[selected.rarity]);

      currentCode = selected.code;
      codeEl.textContent = selected.code;
      rarityEl.textContent = rarityLabels[selected.rarity];
      rarityEl.className = `rarity ${selected.rarity}`;
      messageEl.textContent = message;
      statusText.textContent = "Your OKX referral code has been revealed.";
      orb.classList.remove("spinning");
      spinBtn.disabled = false;
      copyBtn.disabled = false;
    }
  }, 70);
}

async function copyCode() {
  if (!currentCode) return;

  try {
    await navigator.clipboard.writeText(currentCode);
  } catch (error) {
    const temp = document.createElement("textarea");
    temp.value = currentCode;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  }

  showToast("✅ Code copied!");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

spinBtn.addEventListener("click", revealCode);
copyBtn.addEventListener("click", copyCode);
