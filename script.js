
const ownerEmail = "aounasif6675@gmail.com";
const ownerPhone = "03005702588";
let settings = {
  serverIp: "",
  discordLink: "",
  maxUsers: 2000,
  premiumUsers: 0
};

function login() {
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  if (email === ownerEmail && phone === ownerPhone) {
    document.getElementById("login").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
  } else {
    document.getElementById("login").style.display = "none";
    document.getElementById("userPanel").style.display = "block";
    updateUserPanel();
  }
}

function saveSettings() {
  settings.serverIp = document.getElementById("serverIp").value;
  settings.discordLink = document.getElementById("discordLink").value;
  settings.maxUsers = parseInt(document.getElementById("maxUsers").value);
  alert("Settings Saved!");
}

function updateUserPanel() {
  if (settings.premiumUsers >= settings.maxUsers) {
    document.getElementById("premiumArea").innerHTML = "<p>Premium user limit reached. Try again later.</p>";
  }
  document.getElementById("serverInfo").innerText = "Server IP: " + settings.serverIp;
  document.getElementById("discordButton").href = settings.discordLink;
}

function buyPremium() {
  if (settings.premiumUsers < settings.maxUsers) {
    settings.premiumUsers++;
    alert("Premium purchased! You can now join the server.");
  } else {
    alert("Premium limit reached.");
  }
}
