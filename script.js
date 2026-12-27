
/* =====================================
   INITIAL ELEMENTS
===================================== */

const card = document.getElementById("birthdayCard");

const container = document.getElementById("balloonContainer");

const replayButton = document.getElementById("replayButton");


/* =====================================
   BALLOON COLORS
===================================== */

const colors = [
    "#ffffff",
    "#40e7eb",
    "#ff7eb9",
    "#ffd34f",
    "#a78bfa",
    "#ff8b8b",
    "#80ed99",
    "#ffa76b"
];


/* =====================================
   CREATE RANDOM BALLOON
===================================== */

function createBalloon() {

    const balloon = document.createElement("button");

    balloon.type = "button";

    balloon.classList.add("balloon");

    balloon.setAttribute(
        "aria-label",
        "Pop balloon"
    );


    /* RANDOM STARTING POSITION */

    const randomX = Math.random() * 90 + 5;

    balloon.style.left = randomX + "%";

    balloon.style.bottom = "-70px";


    /* RANDOM COLOR */

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    balloon.style.setProperty(
        "--balloon-color",
        color
    );


    /* RANDOM SPEED */

    const duration = 8 + Math.random() * 7;

    balloon.style.setProperty(
        "--duration",
        duration + "s"
    );


    /* RANDOM SIZE */

    const size = 24 + Math.random() * 12;

    balloon.style.width = size + "px";

    balloon.style.height = size * 1.35 + "px";


    /* RANDOM HORIZONTAL MOVEMENT */

    const drift = (Math.random() - 0.5) * 100;

    balloon.style.setProperty(
        "--drift",
        drift + "px"
    );


    /* BALLOON STRING */

    const string = document.createElement("span");

    string.classList.add("string");

    balloon.appendChild(string);


    /* ADD TO SCREEN */

    container.appendChild(balloon);


    /* =================================
       CLICK TO POP
    ================================= */

    balloon.addEventListener("click", function(event) {

        event.stopPropagation();

        if (balloon.classList.contains("popped")) {
            return;
        }


        /* GET BALLOON POSITION */

        const rect = balloon.getBoundingClientRect();

        const cardRect = card.getBoundingClientRect();

        const x =
            rect.left - cardRect.left + rect.width / 2;

        const y =
            rect.top - cardRect.top + rect.height / 2;


        /* CREATE POP PARTICLES */

        createParticles(x, y, color);


        /* POP BALLOON */

        balloon.classList.add("popped");


        /* REMOVE AFTER POP */

        setTimeout(() => {

            balloon.remove();

        }, 300);

    });


    /* =================================
       REMOVE WHEN REACHING TOP
    ================================= */

    balloon.addEventListener("animationend", function(event) {

        if (event.animationName === "balloon-rise") {

            balloon.remove();

        }

    });

}


/* =====================================
   CREATE POP PARTICLES
===================================== */

function createParticles(x, y, color) {

    const particleCount = 14;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("pop-particle");


        /* RANDOM DIRECTION */

        const angle =
            (Math.PI * 2 * i) / particleCount;

        const distance =
            25 + Math.random() * 35;

        const moveX =
            Math.cos(angle) * distance;

        const moveY =
            Math.sin(angle) * distance;


        /* PARTICLE POSITION */

        particle.style.left = x + "px";

        particle.style.top = y + "px";

        particle.style.background = color;


        /* PARTICLE MOVEMENT */

        particle.style.setProperty(
            "--move-x",
            moveX + "px"
        );

        particle.style.setProperty(
            "--move-y",
            moveY + "px"
        );


        /* ADD PARTICLE */

        container.appendChild(particle);


        /* REMOVE PARTICLE */

        setTimeout(() => {

            particle.remove();

        }, 650);

    }

}


/* =====================================
   AUTOMATIC BALLOON GENERATOR
===================================== */

let balloonSpawner;


/* CREATE INITIAL BALLOONS */

function startBalloons() {

    // Initial balloons appear with short delays

    for (let i = 0; i < 5; i++) {

        setTimeout(() => {

            createBalloon();

        }, i * 700);

    }


    // Continuously spawn new balloons

    balloonSpawner = setInterval(() => {

        createBalloon();

    }, 1200);

}


/* =====================================
   REPLAY ANIMATION
===================================== */

function replayAnimation() {

    // Stop previous generator

    clearInterval(balloonSpawner);

    // Remove existing balloons and particles

    container.innerHTML = "";

    // Restart balloon generation

    startBalloons();

}


/* =====================================
   REPLAY BUTTON EVENT
===================================== */

if (replayButton) {

    replayButton.addEventListener(
        "click",
        replayAnimation
    );

}


/* =====================================
   START ANIMATION
===================================== */

startBalloons();

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

document.addEventListener("DOMContentLoaded", function () {

    const bgMusic = document.getElementById("bgMusic");
    const musicButton = document.getElementById("musicButton");

    if (!bgMusic || !musicButton) {
        console.error("Music elements not found!");
        return;
    }

    musicButton.addEventListener("click", async function (event) {

        event.preventDefault();
        event.stopPropagation();

        if (bgMusic.paused) {

            try {
                await bgMusic.play();

                musicButton.textContent = "🔇 Stop Music";

            } catch (error) {

                console.error("Music playback error:", error);

                alert("Music failed to play. Please check your MP3 file.");

            }

        } else {

            bgMusic.pause();
            musicButton.textContent = "🎵 Play Music";

        }

    });

});
});
