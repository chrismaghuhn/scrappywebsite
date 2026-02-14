// Scrappy 3.0 Features

// 1. Scrolling Title
let titleText = " +++ TOAST SIMULATOR 2026 +++ JETZT KAUFEN +++ HILFE ICH BIN IN EINER TITELLEISTE GEFANGEN +++ ";
setInterval(() => {
titleText = titleText.substring(1) + titleText.substring(0, 1);
document.title = titleText;
}, 200);

// 2. Cursor Trail
document.addEventListener('mousemove', function(e) {
const trail = document.createElement('div');
trail.innerText = '🐛'; // Bug trail!
trail.style.position = 'fixed';
trail.style.left = e.clientX + 'px';
trail.style.top = e.clientY + 'px';
trail.style.pointerEvents = 'none';
trail.style.fontSize = '20px';
trail.style.zIndex = '1000';
document.body.appendChild(trail);

setTimeout(() => {
    trail.style.transition = 'opacity 0.5s';
    trail.style.opacity = '0';
    setTimeout(() => trail.remove(), 500);
}, 100);
});

// 3. Useless Search
function uselessSearch() {
const phrases = [
    "Computer sagt nein.",
    "Modem nicht verbunden.",
    "Keine Ergebnisse, aber hier ist ein Keks 🍪",
    "Fehler 404: Gehirn nicht gefunden.",
    "Suche läuft... (dauert ca. 3 Jahre)"
];
alert(phrases[Math.floor(Math.random() * phrases.length)]);
}

// 4. Fake Popup
setTimeout(() => {
document.getElementById('fake-popup').style.display = 'block';
}, 5000);

// --- Scrappy 2.0 Logic below ---

// Fake Visitor Counter
const countDisplay = document.getElementById("visit-count");
let count = Math.floor(Math.random() * 1000000) + 1337;
countDisplay.innerText = count;

setInterval(() => {
count += Math.floor(Math.random() * 10);
if(countDisplay) countDisplay.innerText = count;
}, 2000);

// Runaway Button
const btn = document.getElementById("runaway-btn");
function moveButton() {
const x = Math.random() * (window.innerWidth - 200);
const y = Math.random() * (window.innerHeight - 100);
btn.style.position = "fixed";
btn.style.left = x + "px";
btn.style.top = y + "px";
}

// Fake Download
function startFakeDownload() {
const loader = document.getElementById("loader");
const bar = document.getElementById("bar");
loader.style.display = "block";
let width = 0;
const id = setInterval(() => {
    if (width >= 99) {
    clearInterval(id);
    bar.innerText = "ERROR 418: I'm a teapot";
    bar.style.backgroundColor = "red";
    alert(
        "Download fehlgeschlagen: Kein Internet? Oder vielleicht liegt es an uns.",
    );
    } else {
    width++;
    bar.style.width = width + "%";
    bar.innerHTML = width * 1 + "%";
    }
}, 50);
}
