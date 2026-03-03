// Onze lokale "Kledingkast" Database
const outfitDatabase = {
    "calm": {
        "titel": "Soft Beige Aesthetic",
        "advies": "Perfect voor een rustige dag. Kies voor oversized gebreide stoffen en aardetinten.",
        "img": "img/sweater.png"
    },
    "boss": {
        "titel": "Structured Power",
        "advies": "Tijd om te knallen! Draag strakke lijnen en donkere, luxe stoffen.",
        "img": "img/blazer.png"
    },
    "romantic": {
        "titel": "Elegant Flow",
        "advies": "Kies voor pastelkleuren en zachte, golvende materialen voor een dromerige look.",
        "img": "img/dress.png"
    }
};

function toggleChat() {
    const chatWindow = document.getElementById("chat-window");
    chatWindow.classList.toggle("hidden");
    
    const content = document.getElementById('chat-content');
    if (content.innerHTML === "") {
        showWelcome();
    }
}

function showWelcome() {
    const content = document.getElementById('chat-content');
    content.innerHTML = `
        <p><b>Assistant:</b> Hallo! Welke mood wil je vandaag uitstralen?</p>
        <div style="margin-top: 10px;">
            <button class="mood-btn" onclick="applyMood('calm')">Calm</button>
            <button class="mood-btn" onclick="applyMood('boss')">Boss</button>
            <button class="mood-btn" onclick="applyMood('romantic')">Romantic</button>
        </div>
    `;
}

function applyMood(mood) {
    const content = document.getElementById('chat-content');
    const item = outfitDatabase[mood];

    content.innerHTML += `<div style="text-align:right; margin: 10px 0; color: #666;"><i>Je koos: ${mood}</i></div>`;

    if (item) {
        content.innerHTML += `
            <div style="background: white; border: 1px solid #ddd; padding: 10px; border-radius: 10px; margin-bottom: 10px;">
                <p><b>Assistant:</b> Voor een <b>${mood}</b> mood raad ik dit aan:</p>
                <img src="${item.img}" style="width: 60px; display: block; margin: 10px 0;">
                <p><strong>${item.titel}</strong></p>
                <p style="font-size: 0.8rem; color: #555;">${item.advies}</p>
            </div>
        `;
    }
    content.scrollTop = content.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('user-input');
    const mood = input.value.toLowerCase().trim();
    
    if (mood === "") return;
    
    applyMood(mood);
    input.value = "";
}

// Enter toets ondersteuning
document.getElementById('user-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});