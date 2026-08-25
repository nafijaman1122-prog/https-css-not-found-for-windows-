/**
 * ============================================================================
 * js/fireworks.js - Celebratory Canvas Fireworks Engine
 * ============================================================================
 */

'use strict';

class FireworksEngine {
    constructor(canvasId = 'fireworks-canvas') {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.warn(`FireworksEngine: Canvas with ID '${canvasId}' not found.`);
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.isRunning = false;
        this.rafId = null;

        this.resize();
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

    burst(x = window.innerWidth / 2, y = window.innerHeight / 3, particleCount = 60) {
        const colors = ['#ff4d6d', '#ff758f', '#ffb703', '#ffffff', '#c9184a'];

        for (let i = 0; i < particleCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;

            this.particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                decay: Math.random() * 0.02 + 0.015,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 3 + 2
            });
        }

        if (!this.isRunning) {
            this.start();
        }
    }

    start() {
        this.isRunning = true;
        this.loop();
    }

    loop() {
        if (!this.isRunning || !this.ctx) return;

        this.ctx.globalCompositeOperation = 'destination-out';
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.globalCompositeOperation = 'lighter';

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05; // Gravity
            p.alpha -= p.decay;

            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
                continue;
            }

            this.ctx.save();
            this.ctx.globalAlpha = p.alpha;
            this.ctx.fillStyle = p.color;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }

        if (this.particles.length === 0) {
            this.isRunning = false;
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            return;
        }

        this.rafId = requestAnimationFrame(() => this.loop());
    }
}

// Global initialization
if (typeof window !== 'undefined') {
    window.FireworksEngine = FireworksEngine;

    document.addEventListener('DOMContentLoaded', () => {
        window.fireworksEngine = new FireworksEngine('fireworks-canvas');
    });
}