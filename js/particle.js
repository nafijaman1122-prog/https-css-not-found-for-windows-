/**
 * ============================================================================
 * js/particle.js - Ambient Background Hearts & Floating Particles
 * ============================================================================
 */

'use strict';

class ParticleSystem {
    constructor(canvasId = 'particle-canvas') {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.warn(`ParticleSystem: Canvas with ID '${canvasId}' not found.`);
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.maxParticles = 35;
        this.isRunning = false;
        this.rafId = null;

        this.resize();
        this.init();
        this.initEventListeners();
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    initEventListeners() {
        window.addEventListener('resize', () => this.resize());
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push(this.createParticle());
        }
        this.start();
    }

    createParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height + this.canvas.height,
            size: Math.random() * 8 + 4,
            speedY: Math.random() * 1.2 + 0.3,
            speedX: Math.random() * 0.6 - 0.3,
            opacity: Math.random() * 0.6 + 0.2,
            color: ['#ff4d6d', '#ff758f', '#ffccd5', '#ffffff'][Math.floor(Math.random() * 4)]
        };
    }

    drawHeart(ctx, x, y, size, color, opacity) {
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.translate(x, y);
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
        ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }

    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            p.y -= p.speedY;
            p.x += p.speedX;

            this.drawHeart(this.ctx, p.x, p.y, p.size, p.color, p.opacity);

            if (p.y < -20) {
                this.particles[i] = this.createParticle();
                this.particles[i].y = this.canvas.height + 10;
            }
        }

        if (this.isRunning) {
            this.rafId = requestAnimationFrame(() => this.update());
        }
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.update();
    }

    stop() {
        this.isRunning = false;
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
    }
}

// Global initialization
if (typeof window !== 'undefined') {
    window.ParticleSystem = ParticleSystem;

    document.addEventListener('DOMContentLoaded', () => {
        window.particleSystem = new ParticleSystem('particle-canvas');
    });
}