const API_URL = "/api/messages";

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");
const counter = document.getElementById("counter");

// 🔹 USERNAME
let username = localStorage.getItem("username");
let loadedMessages = [];

if (!username) {
  username = prompt("Ingresa tu nombre:");
  localStorage.setItem("username", username);
}

// 🔹 OBTENER MENSAJES
async function getMessages() {
  const isAtBottom =
    messagesDiv.scrollHeight - messagesDiv.scrollTop <= messagesDiv.clientHeight + 50;

  const res = await fetch(API_URL);
  const data = await res.json();

  data.forEach(msg => {
    const text = msg.text || msg.message;
    const user = msg.user || "Anon";

    // 🔥 evitar duplicados
    const exists = loadedMessages.some(
      m => m.text === text && m.user === user
    );

    if (!exists) {
      loadedMessages.push({ text, user });

      const div = document.createElement("div");
      div.className = "message";

      const isMe = user === username;
      div.classList.add(isMe ? "me" : "other");

      const time = new Date().toLocaleTimeString();

      div.innerHTML = `
        <strong>${user}</strong><br>
        ${formatMessage(text)}
        <div style="font-size:10px;opacity:0.6;margin-top:5px;">${time}</div>
      `;

      messagesDiv.appendChild(div);
    }
  });

  if (isAtBottom) {
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }
}

// 🔹 ENVIAR MENSAJE
async function sendMessage(text) {
  if (text.length > 140) return;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      user: username,
      text: text
    })
  });

  input.value = "";
}

// 🔹 ENTER PARA ENVIAR
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && input.value.trim() !== "") {
    sendMessage(input.value.trim());
  }
});

input.addEventListener("input", () => {
  counter.textContent = `${input.value.length}/140`;
});

// 🔹 AUTO REFRESH
setInterval(getMessages, 2000);

// 🔹 FORMAT MESSAGE (IMAGEN + LINK)
function formatMessage(text) {
  // Imagen
  if (text.match(/\.(jpeg|jpg|gif|png)$/)) {
    return `<img src="${text}" style="max-width:200px;border-radius:10px;">`;
  }

  // Link normal
  if (text.startsWith("http")) {
    return `<a href="${text}" target="_blank">${text}</a>`;
  }

  return text;
}

// 🔹 INICIO
getMessages();