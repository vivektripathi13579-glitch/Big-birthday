
// 26 BIRTHDAY WISHES

const wishes = [
    "May your confidence grow every day.",
    "May you laugh until your cheeks hurt.",
    "May good news find its way to you.",
    "May your dreams become reality.",
    "May new adventures surprise you.",
    "May you always feel proud of yourself.",
    "May your favourite songs never get old.",
    "May you find beauty in little things.",
    "May kind people cross your path.",
    "May you never stop dreaming.",
    "May you find courage for new beginnings.",
    "May ordinary days become extraordinary.",
    "May you discover beautiful places.",
    "May you never run out of reasons to smile.",
    "May peace find you on busy days.",
    "May you always believe in yourself.",
    "May your efforts bloom into success.",
    "May you receive the kindness you deserve.",
    "May every season teach you something.",
    "May you trust your own timing.",
    "May you see more beautiful sunsets.",
    "May you celebrate every little victory.",
    "May your heart stay hopeful.",
    "May laughter always find you.",
    "May this year exceed your expectations.",
    "May your possibilities always remain endless."
];

const wishesGrid = document.getElementById("wishesGrid");

wishes.forEach((wish, index) => {

    const card = document.createElement("div");

    card.classList.add("wish-card");

    card.innerHTML = `
        <span>✧ Wish ${index + 1} ✧</span>
    `;

    let opened = false;

    card.addEventListener("click", () => {

        opened = !opened;

        card.innerHTML = opened
            ? wish
            : `✧ Wish ${index + 1} ✧`;

    });

    wishesGrid.appendChild(card);

});


// HAPPINESS MACHINE

const surprises = [
    "You deserve days that feel like your favourite song.",
    "May something unexpectedly beautiful happen today.",
    "Your possibilities are bigger than you imagine.",
    "Never underestimate your own magic.",
    "You deserve happiness without having to earn it.",
    "Your next chapter can be your favourite one.",
    "May your smile have a thousand reasons.",
    "Keep growing at your own beautiful pace.",
    "The world is full of things waiting to surprise you.",
    "You are allowed to dream bigger."
];

const surpriseButton =
document.getElementById("surpriseButton");

const surpriseText =
document.getElementById("surpriseText");

surpriseButton.addEventListener("click", () => {

    const randomIndex =
    Math.floor(Math.random() * surprises.length);

    surpriseText.textContent =
    surprises[randomIndex];

});


// BIRTHDAY CAKE

const cake = document.getElementById("cake");
const flame = document.getElementById("flame");
const cakeMessage = document.getElementById("cakeMessage");

let candleOff = false;

cake.addEventListener("click", () => {

    if (candleOff) return;

    flame.classList.add("off");

    cakeMessage.textContent =
    "Your wish has been sent into the universe! ✨";

    candleOff = true;

    createConfetti();

});


// CONFETTI ANIMATION

const canvas =
document.getElementById("confetti");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createConfetti() {

    const colors = [
        "#d6bdf5",
        "#f5bfd9",
        "#fff1c9",
        "#b9d8e9",
        "#d4c6ef"
    ];

    for (let i = 0; i < 150; i++) {

        particles.push({

            x: window.innerWidth / 2,
            y: window.innerHeight / 2,

            size: Math.random() * 8 + 3,

            speedX: (Math.random() - 0.5) * 10,
            speedY: (Math.random() - 0.5) * 10,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ],

            life: 100

        });

    }

    animateConfetti();

}


function animateConfetti() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {

        p.x += p.speedX;
        p.y += p.speedY;

        p.life--;

        ctx.fillStyle = p.color;

        ctx.fillRect(
            p.x,
            p.y,
            p.size,
            p.size
        );

    });

    if (particles.length > 0) {

        requestAnimationFrame(animateConfetti);

    }

}


// FINAL CELEBRATION

const celebrateButton =
document.getElementById("celebrateButton");

celebrateButton.addEventListener("click", () => {

    createConfetti();

    setTimeout(createConfetti, 500);

    setTimeout(createConfetti, 1000);

});

