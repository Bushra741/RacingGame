function isCollide(a, b) {
    var aRect = a.getBoundingClientRect();
    var bRect = b.getBoundingClientRect();

    return !(
        ((aRect.top + aRect.height) < bRect.top) ||
        (aRect.top > (bRect.top + bRect.height)) ||
        ((aRect.left + aRect.width) < bRect.left) ||
        (aRect.left > (bRect.left + bRect.width))
    );
}

export class Car {
    constructor(targetEl, input) {
        this.targetEl = targetEl;
        this.input = input;
        this.position = { x: 0, y: 0 };
        this.velocity = { x: 0, y: 0 };
        this.rotation = 0;
        this.width = 32;
        this.height = 32;
        this.speed = 0;
        this.acceleration = 300;
        this.maxSpeed = 600;
        this.friction = 100;
        this.trackProgress = 0;
        this.lane = 0;
        this.leftWasDown = false;
        this.rightWasDown = false;
        this.alive = true;
        this.frameRate = 1 / 14;
        this.animationTimer = 0;
        this.animationStep = 0;
        this.el = this.#init();
        this.baseLaneRadius = 0;
        this.laneOffset = 0;
        this.startTime = null;
        this.elapsedTime = 0;
        this.timerInterval = null;
    }

    #init() {
        let el = document.createElement("div");
        el.id = "player";
        this.targetEl.append(el);
        return el;
    }

    checkCollision() {
        const obstacles = this.targetEl.querySelectorAll(".cone, .box, .side");

        obstacles.forEach(obstacle => {
            if (isCollide(this.el, obstacle)) {
                this.die();
            }
        });
    }
    startTimer() {
    if (this.startTime !== null) return;

    const timerEl = document.getElementById("timerLabel1");
    if (!timerEl) return; 

    this.startTime = Date.now();

    this.timerInterval = setInterval(() => {
        this.elapsedTime = Date.now() - this.startTime;

        let seconds = Math.floor(this.elapsedTime / 1000);
        let minutes = Math.floor(seconds / 60);

        seconds = seconds % 60;

        timerEl.textContent =
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");
    }, 100); 
}

formatTime(ms) {
    let totalSeconds = Math.floor(ms / 1000);
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;

    return (
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
    );
}

die() {
    if (!this.alive) return;

    this.alive = false;
    clearInterval(this.timerInterval);

    const level = document.body.dataset.level || "easy";
    const storageKey = `highScore_${level}`;

    let bestTimeMs = Number(localStorage.getItem(storageKey)) || 0;

    if (this.elapsedTime > bestTimeMs) {
        bestTimeMs = this.elapsedTime;
        localStorage.setItem(storageKey, bestTimeMs);
    }

    const bestTimeEl = document.getElementById("bestTime");
    if (bestTimeEl) {
        bestTimeEl.textContent = this.formatTime(bestTimeMs);
    }

    document.getElementById("died").classList.add("show");
}

    update(deltaTime) {
        if (!this.alive) return;

        if (this.input.keys.ArrowRight && !this.rightWasDown) {
            this.lane = 0;
        }

        if (this.input.keys.ArrowLeft && !this.leftWasDown) {
            this.lane = 1;
        }
        this.leftWasDown = !!this.input.keys.ArrowLeft;
        this.rightWasDown = !!this.input.keys.ArrowRight;
        if (this.input.keys.a) {
            this.startTimer();

            this.speed += this.acceleration * deltaTime;

            this.animationTimer += deltaTime;
            this.animationStep = Math.floor(this.animationTimer / this.frameRate) % 10;


        } else {
            this.speed -= this.friction * deltaTime;
            this.animationTimer = 0;
            this.animationStep = 0;
        }

        if (this.input.keys.d) {
            this.speed -= 200 * deltaTime;
        }

        this.speed = Math.max(0, Math.min(this.speed, this.maxSpeed));

        this.trackProgress += this.speed * deltaTime;

        const track = this.getTrackPosition();

        this.position.x = track.x;
        this.position.y = track.y;

        this.rotation = track.angle * (180 / Math.PI);

        this.draw();
        this.checkCollision();
    }

    draw() {
        this.el.style.left = (this.position.x - 16) + "px";
        this.el.style.top = (this.position.y - 16) + "px";
        this.el.style.transform = `rotate(${this.rotation}deg)`;
        this.el.className = "a-" + this.animationStep;
    }



    getTrackPosition() {
        const w = this.targetEl.clientWidth;
        const h = this.targetEl.clientHeight;

         const xLeft = w * 0.26;
        const xRight = w * 0.76;
        const centerY = h * 0.5;

        const radius = h * 0.26;
        const laneOffset = h * 0.07;

        const straightLength = xRight - xLeft;
        const curveLength = Math.PI * radius;
        const totalLength = 2 * straightLength + 2 * curveLength;

        this.trackProgress %= totalLength;

        let d = this.trackProgress - 20;
        console.log(d)

        let x, y, angle;

        if (d < straightLength) {
            x = xLeft + d;
            y = centerY + radius;
            angle = 0;
        }
        else {
            d -= straightLength;

            if (d < curveLength) {
                const a = Math.PI / 2 - d / radius;

                x = xRight + radius * Math.cos(a);
                y = centerY + radius * Math.sin(a);
                angle = Math.atan2(-Math.cos(a), Math.sin(a));
            }
            else {
                d -= curveLength;

                if (d < straightLength) {
                    x = xRight - d;
                    y = centerY - radius;
                    angle = Math.PI;
                }
                else {
                    d -= straightLength;

                    const a = -Math.PI / 2 - d / radius;

                    x = xLeft + radius * Math.cos(a);
                    y = centerY + radius * Math.sin(a);
                    angle = Math.atan2(-Math.cos(a), Math.sin(a));
                }
            }
        }

        const offset = this.lane === 0
            ? -laneOffset
            : laneOffset;

        x += Math.sin(angle) * offset;
        y -= Math.cos(angle) * offset;

        return { x, y, angle };
    }

}
