// MX CHAT JavaScript

const chatArea = document.getElementById("chatArea");
const input = document.getElementById("messageInput");

// Welcome time
const welcomeTime = document.getElementById("welcomeTime");
if (welcomeTime) {
    welcomeTime.textContent = getTime();
}

// Enter key support
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

// Get current time
function getTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Send message
function sendMessage() {
    const text = input.value.trim();

    if (!text) return;

    addUserMessage(text);

    input.value = "";

    showTyping();

    setTimeout(() => {
        removeTyping();

        const response = generateAIResponse(text);

        addAIMessage(response);
    }, 1200);
}

// User message
function addUserMessage(text) {

    const message = document.createElement("div");

    message.className = "message user";

    message.innerHTML = `
        <div class="bubble">
            ${escapeHTML(text)}
            <span class="time">${getTime()}</span>
        </div>
    `;

    chatArea.appendChild(message);

    scrollBottom();
}

// AI message
function addAIMessage(text) {

    const message = document.createElement("div");

    message.className = "message ai";

    message.innerHTML = `
        <div class="avatar">🤖</div>

        <div class="bubble">
            ${text}

            <br>

            <button class="copy-btn"
                onclick="copyText(this)">
                Copy
            </button>

            <span class="time">
                ${getTime()}
            </span>
        </div>
    `;

    chatArea.appendChild(message);

    scrollBottom();
}

// Typing indicator
function showTyping() {

    const typing = document.createElement("div");

    typing.className = "message ai";
    typing.id = "typing";

    typing.innerHTML = `
        <div class="avatar">🤖</div>

        <div class="bubble">
            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;

    chatArea.appendChild(typing);

    scrollBottom();
}

// Remove typing indicator
function removeTyping() {

    const typing =
        document.getElementById("typing");

    if (typing) {
        typing.remove();
    }
}

// Copy message
function copyText(button) {

    const text =
        button.parentElement.innerText
            .replace("Copy", "");

    navigator.clipboard.writeText(text);

    button.innerText = "Copied!";

    setTimeout(() => {
        button.innerText = "Copy";
    }, 1500);
}

// Clear chat
function clearChat() {

    chatArea.innerHTML = `
        <div class="message ai">
            <div class="avatar">🤖</div>

            <div class="bubble">
                Hello! I am MX CHAT. Ask me anything.
                <span class="time">
                    ${getTime()}
                </span>
            </div>
        </div>
    `;
}

// New chat
function newChat() {
    clearChat();
}

// Scroll to bottom
function scrollBottom() {
    chatArea.scrollTop =
        chatArea.scrollHeight;
}

// Escape HTML
function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}

/*
===================================================
AI RESPONSE FUNCTION
Replace with your API integration
===================================================
*/

function generateAIResponse(message) {

    const msg = message.toLowerCase();

    if (msg.includes("hello") || msg.includes("hi")) {
        return "👋 Hello! Welcome to MX CHAT.";
    }

    if (msg.includes("who are you")) {
        return "I am MX CHAT, your AI assistant.";
    }

    if (msg.includes("html")) {
        return "HTML stands for HyperText Markup Language and is used to create web pages.";
    }

    if (msg.includes("css")) {
        return "CSS is used to style and design web pages.";
    }

    if (msg.includes("javascript")) {
        return "JavaScript adds interactivity and dynamic behavior to websites.";
    }

    const responses = [
        "That's interesting. Tell me more.",
        "I'm here to help with coding, learning, and ideas.",
        "MX CHAT is ready for AI integration.",
        "Great question! A real AI model can answer this in detail.",
        "You can connect OpenAI, Gemini, Claude, or any AI API here."
    ];

    return responses[
        Math.floor(Math.random() * responses.length)
    ];
}