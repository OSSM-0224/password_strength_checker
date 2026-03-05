var generateBtn = document.querySelector(".generate-btn");
var copyBtn = document.querySelector(".copy-btn");

var hackerTerminal = document.getElementById("hackerTerminal");
var terminalText = document.getElementById("terminalText");

var passwordInput = document.getElementById("passwordInput");
var testBtn = document.querySelector(".test-btn");

var strengthText = document.querySelector(".strength");
var percentText = document.querySelector(".percent");

var bars = document.querySelectorAll(".bar");
var roastText = document.querySelector(".roast p");

// roast messages

let hackerMessages = [
  "ACCESSING DATABASE...",
  "CRACKING PASSWORD...",
  "BYPASSING FIREWALL...",
  "PASSWORD CRACKED IN 0.02s",
  "SECURITY LEVEL: TRASH",
];
function startHackerMode() {
  hackerTerminal.style.display = "block";
  terminalText.textContent = "";
  let i = 0;
  const interval = setInterval(() => {
    if (i < hackerMessages.length) {
      terminalText.textContent += hackerMessages[i] + "\n";
      i++;
    } else {
      clearInterval(interval);
    }
  }, 600);
}

let roasts = [
  "This password could be hacked by a potato.",
  "Even my grandma's cookie recipe is safer.",
  "Bro... even a toddler can guess this.",
  "Hackers are laughing right now.",
  "This password belongs in a museum.",
  "Security level: open door policy.",
  "Congratulations. You invented the worst password.",
  "My calculator has better security.",
];

function generatePassword() {
  generateBtn.classList.add("generating");
  passwordInput.value = "AI generating...";
  setTimeout(() => {
    var lowercase = "abcdefghijklmnopqrstuvwxyz";
    var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var numbers = "0123456789";
    var symbols = "!@#$%^&*()_+";
    var allChars = lowercase + uppercase + numbers + symbols;
    var password = "";
    for (let i = 0; i < 12; i++) {
      const randomIndex = Math.floor(Math.random() * allChars.length);
      password += allChars[randomIndex];
    }
    passwordInput.value = password;
    generateBtn.classList.remove("generating");
  }, 1000);
}
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", () => {
  var password = passwordInput.value;
  if (password === "") {
    alert("No password to copy!");
    return;
  }
  navigator.clipboard.writeText(password);
  copyBtn.textContent = "COPIED!";
  setTimeout(() => {
    copyBtn.textContent = "COPY";
  }, 1500);
});

var togglePassword = document.getElementById("togglePassword");
togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "visibility_off";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "visibility";
  }
});

testBtn.addEventListener("click", () => {
  var password = passwordInput.value;
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (password.length >= 12) score++;
  var percent = score * 20;
  percentText.textContent = percent + "%";
  bars.forEach((bar, index) => {
    if (index < score) {
      bar.style.background = "#ff4b4b";
    } else {
      bar.style.background = "#c9ced6";
    }
  });

  if (percent <= 20) {
    strengthText.textContent = "ABSOLUTELY WEAK";
  } else if (percent <= 40) {
    strengthText.textContent = "VERY BAD";
  } else if (percent <= 60) {
    strengthText.textContent = "MEH...";
  } else if (percent <= 80) {
    strengthText.textContent = "DECENT";
  } else {
    strengthText.textContent = "UNHACKABLE GOD MODE";
  }
  const randomRoast = roasts[Math.floor(Math.random() * roasts.length)];
  roastText.textContent = randomRoast;

  if (percent <= 40) {
    startHackerMode();
  } else {
    hackerTerminal.style.display = "none";
  }
});
