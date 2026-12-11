
const NUMBER_OF_SAND_PARTICLES = 300;
const MAX_SAND_SIZE = 3;
const MAX_SAND_SPEED = 2;

const SAND_COLOURS = [
    '#e8d2a0',
    '#d9bd87',
    '#f0dcb5',
    '#c9aa72',
    '#e5c994'
];

const sandParticles = [];

const canvas = document.createElement('canvas');

canvas.style.position = 'fixed';
canvas.style.pointerEvents = 'none';
canvas.style.top = '0px';
canvas.style.left = '0px';
canvas.style.zIndex = '10';

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

const createSandParticle = () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    width: Math.random() * MAX_SAND_SIZE + 1,
    height: Math.random() * 1.5 + 0.3,
    color: SAND_COLOURS[
        Math.floor(Math.random() * SAND_COLOURS.length)
    ],
    speed: Math.random() * MAX_SAND_SPEED + 0.5,
    sway: Math.random() * 2 + 1,
    rotation: Math.random() * Math.PI
});

const drawSandParticle = particle => {
    ctx.save();

    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);

    ctx.fillStyle = particle.color;
    ctx.globalAlpha = 0.8;

    ctx.beginPath();

    ctx.ellipse(
        0,
        0,
        particle.width,
        particle.height,
        0,
        0,
        Math.PI * 2
    );

    ctx.fill();
    ctx.restore();
};

const updateSandParticle = particle => {
    particle.x += particle.sway;
    particle.y += particle.speed * 0.3;

    if (particle.x > canvas.width) {
        particle.x = 0;
    }

    if (particle.y > canvas.height) {
        particle.y = 0;
        particle.x = Math.random() * canvas.width;
    }
};

const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    sandParticles.forEach(particle => {
        updateSandParticle(particle);
        drawSandParticle(particle);
    });

    requestAnimationFrame(animate);
};

for (let i = 0; i < NUMBER_OF_SAND_PARTICLES; i++) {
    sandParticles.push(createSandParticle());
}

animate();
