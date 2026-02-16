let currentSlide = 0;

function nextSlide() {
  const slider = document.getElementById("slider");

  if (currentSlide === 0) {
    slider.style.transform = "translateX(-50%)";
    currentSlide = 1;
  } else {
    slider.style.transform = "translateX(0%)";
    currentSlide = 0;
  }
}

function updateTime() {
  const now = new Date();

  const time = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });

  const date = now.toLocaleDateString([], {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  document.getElementById("timeText").innerText = time;
  document.getElementById("footerTime").innerText = time;
  document.getElementById("dateText").innerText = date;
}

setInterval(updateTime, 1000);
updateTime();
const gameIcon = document.getElementById("gameImg");
const gameScreen = document.getElementById("gameScreen");
const gameFrame = document.getElementById("gameFrame");
const closeGame = document.getElementById("closeGame");





gameIcon.addEventListener("click", () => {
  gameScreen.classList.add("active");
  let notifTimer = null;

 

  // Clear old timer if game reopened
  if (notifTimer) clearTimeout(notifTimer);

  // 🔔 Notification after 50 seconds
  notifTimer = setTimeout(() => {
    popup.style.display = "block";
    sound.play();
      setTimeout(() => {
    if (gameScreen.classList.contains("active")) {
      gameScreen.classList.remove("active");
      gameFrame.innerHTML = ""; // unload game
    }
  }, 5000);
  }, 50000);
});

 




closeGame.addEventListener("click", () => {
  gameScreen.classList.remove("active");
    let notifTimer = null;

  gameFrame.innerHTML = "";
  

  if (notifTimer) {
    clearTimeout(notifTimer);
    notifTimer = null;
  }
});



const popup = document.getElementById("notificationPopup");
const replyBtn = document.getElementById("replyBtn");
const chatWindow = document.querySelector(".chat-window");
const chatMessages = document.getElementById("chatMessages");
const popupText = document.getElementById("popupText");
const closechat = document.getElementById("closechat");

closechat.addEventListener("click", () => {
  chatWindow.classList.remove("active");
  chatWindow.style="none";
  
  
  
  
  
  

});

const her = document.querySelector(".her");
her.addEventListener("click", () => {
  chatWindow.classList.add("active");
  chatWindow.style 
});

const folderIcon = document.getElementById("foldimg");
const previewWindow = document.getElementById("previewWindow");

folderIcon.addEventListener("click", () => {
  previewWindow.classList.add("active");
  previewWindow.style.display = "block";
});

const closeFolder = document.getElementById("closeFolder");
const sound = document.getElementById("notif");
closeFolder.addEventListener("click", () => {
  previewWindow.classList.remove("active");
  previewWindow.style.display = "none";
});



document.getElementById("off").addEventListener("click", () => {
  if (window.parent && window.parent.closeComputerHTML) {
    window.parent.closeComputerHTML();
  }
    window.parent.startConversationDialogue();

});








// Single function to open chat
function openChatFromNotification() {
  chatWindow.style.display = "flex";
  popup.style.display = "none";

  // Prevent duplicate message
  if (!chatMessages.children.length) {
    const msg = document.createElement("div");
    msg.classList.add("message");
    msg.innerText = popupText.innerText;
    chatMessages.appendChild(msg);
  }
}


// Click on notification body
popup.addEventListener("click", openChatFromNotification);

// Click on reply button (prevent double trigger)
replyBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // ⬅️ VERY IMPORTANT
  openChatFromNotification();
});

const chatInput = document.querySelector(".chat-input");

function sendMessage() {
  const message = chatInput.value.trim();
  if (message === "") return;

  const newMessage = document.createElement("div");
  newMessage.classList.add("message", "user-message");
  newMessage.textContent = message;

  chatMessages.appendChild(newMessage);

  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

chatInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

const fullscreenBtn = document.getElementById("fullscreenBtn");



