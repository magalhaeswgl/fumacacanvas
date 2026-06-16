const canvas = document.getElementById('fluidCanvas');
const ctx = canvas.getContext('2d');

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const particles = [];
const maxParticles = 400;
const mouse = { x: null, y: null, vX: 0, vY: 0, lastX: null, lastY: null };

window.addEventListener('mousemove', (e) => {
    if (mouse.lastX !== null) {
        mouse.vX = e.clientX - mouse.lastX;
        mouse.vY = e.clientY - mouse.lastY;
    }
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.lastX = e.clientX;
    mouse.lastY = e.clientY;

    if (Math.abs(mouse.vX) + Math.abs(mouse.vY) > 5) {
        for (let i = 0; i < 3; i++) {
            particles.push(new FluidParticle(mouse.x, mouse.y, mouse.vX * 0.2, mouse.vY * 0.2));
        }
    }
});

window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
    mouse.lastX = null;
    mouse.lastY = null;
});

class FluidParticle {
    constructor(x, y, vX, vY) {
        this.x = x;
        this.y = y;
        this.vX = vX + (Math.random() - 0.5) * 2;
        this.vY = vY + (Math.random() - 0.5) * 2;
        this.alpha = 1;
        
        const gray = 30 + Math.random() * 180;
        this.r = gray;
        this.g = gray + (Math.random() - 0.5) * 30;
        this.b = gray + (Math.random() - 0.5) * 30;
        
        this.r = Math.min(230, Math.max(15, this.r));
        this.g = Math.min(230, Math.max(15, this.g));
        this.b = Math.min(230, Math.max(15, this.b));
        
        this.size = Math.random() * 40 + 20;
        this.decay = Math.random() * 0.015 + 0.008;
    }

    draw() {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        
        let gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size);
        gradient.addColorStop(0, `rgba(${this.r}, ${this.g}, ${this.b}, ${this.alpha * 0.9})`);
        gradient.addColorStop(0.3, `rgba(${this.r * 0.85}, ${this.g * 0.85}, ${this.b * 0.85}, ${this.alpha * 0.6})`);
        gradient.addColorStop(0.6, `rgba(${this.r * 0.6}, ${this.g * 0.6}, ${this.b * 0.6}, ${this.alpha * 0.25})`);
        gradient.addColorStop(0.85, `rgba(${this.r * 0.3}, ${this.g * 0.3}, ${this.b * 0.3}, ${this.alpha * 0.05})`);
        gradient.addColorStop(1, `rgba(0, 0, 0, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.vX *= 0.96;
        this.vY *= 0.96;
        this.vY -= 0.1;
        this.x += this.vX;
        this.y += this.vY;
        this.alpha -= this.decay;
        this.size += 0.5;
    }
}

function animate() {
    ctx.fillStyle = 'rgba(4, 4, 6, 0.08)';
    ctx.fillRect(0, 0, width, height);

    if (mouse.x !== null && Math.random() > 0.5) {
        particles.push(new FluidParticle(mouse.x, mouse.y, 0, 0));
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }

    if (particles.length > maxParticles) {
        particles.shift();
    }

    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

animate();