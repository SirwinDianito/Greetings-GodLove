
const balloonContainer = document.getElementById("balloonContainer");
const replayButton = document.getElementById("replayButton");
const musicButton = document.getElementById("musicButton");
const bgMusic = document.getElementById("bgMusic");
const starsContainer = document.getElementById("stars");

const colors = [
    "#ff5c8a",
    "#ffbd59",
    "#8c7bff",
    "#5ce1e6",
    "#ff80bf",
    "#a8e063",
    "#d18cff"
];

let balloonInterval = null;
let initialTimeouts = [];
let musicIsPlaying = false;

// CREATE STARS
function createStars() {
    starsContainer.innerHTML = "";

    for (let i = 0; i < 55; i++) {
        const star = document.createElement("div");
        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.width = (Math.random() * 3 + 1) + "px";
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + "s";

        starsContainer.appendChild(star);
    }
}

// CREATE BALLOON
function createBalloon() {
    const balloon = document.createElement("div");
    balloon.className = "balloon";

    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.floor(Math.random() * 18 + 25);
    const duration = Math.random() * 7 + 9;
    const randomLeft = Math.random() * 88 + 6;
    const drift = (Math.random() * 100 - 50);

    balloon.style.setProperty("--balloon-color", color);
    balloon.style.setProperty("--size", size + "px");
    balloon.style.setProperty("--duration", duration + "s");
    balloon.style.setProperty("--drift", drift + "px");
    balloon.style.left = randomLeft + "%";

    const string = document.createElement("div");
    string.className = "balloon-string";
    balloon.appendChild(string);

    balloon.addEventListener("click", function () {
        if (balloon.classList.contains("popping")) return;

        createParticles(balloon, color);
        balloon.classList.add("popping");

        setTimeout(() => {
            balloon.remove();
        }, 300);
    });

    balloon.addEventListener("animationend", function (event) {
        if (event.animationName === "balloon-rise") {
            balloon.remove();
        }
    });

    balloonContainer.appendChild(balloon);
}

// POP PARTICLES
function createParticles(balloon, color) {
    const rect = balloon.getBoundingClientRect();
    const parentRect = balloonContainer.getBoundingClientRect();

    const centerX = rect.left - parentRect.left + rect.width / 2;
    const centerY = rect.top - parentRect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement("div");
        particle.className = "particle";

        particle.style.background = color;
        particle.style.left = centerX + "px";
        particle.style.top = centerY + "px";

        particle.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
        particle.style.setProperty("--y", (Math.random() * 120 - 60) + "px");

        balloonContainer.appendChild(particle);

        setTimeout(() => particle.remove(), 650);
    }
}

// START BALLOONS
function startBalloons() {
    stopBalloons();

    balloonContainer.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const timeout = setTimeout(() => {
            createBalloon();
        }, i * 700);

        initialTimeouts.push(timeout);
    }

    balloonInterval = setInterval(() => {
        createBalloon();
    }, 1200);
}

// STOP BALLOONS
function stopBalloons() {
    if (balloonInterval) {
        clearInterval(balloonInterval);
        balloonInterval = null;
    }

    initialTimeouts.forEach(timeout => clearTimeout(timeout));
    initialTimeouts = [];
}

// REPLAY
function replayAnimation() {
    stopBalloons();
    startBalloons();
}

replayButton.addEventListener("click", replayAnimation);

// MUSIC BUTTON
musicButton.addEventListener("click", async function () {

    if (bgMusic.paused) {
        try {
            await bgMusic.play();

            musicIsPlaying = true;
            musicButton.textContent = "🔇 Stop Music";

        } catch (error) {
            console.error("Music playback error:", error);

            alert(
                "Hindi ma-play ang music. Check kung tama ang MP3 filename at na-upload ito sa GitHub."
            );
        }

    } else {
        bgMusic.pause();

        musicIsPlaying = false;
        musicButton.textContent = "🎵 Play Music";
    }
});

// INITIALIZE
createStars();
startBalloons();
