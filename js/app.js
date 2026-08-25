/**
 * ============================================================================
 * js/app.js - Master Application Controller & Orchestrator
 * ============================================================================
 */

'use strict';

class AppController {
    constructor() {
        // Updated IDs to match your index.html exact DOM elements
        this.landingOverlay = document.getElementById('start-screen') || document.getElementById('landing-overlay');
        this.startBtn = document.querySelector('.start-screen button') || 
                        document.querySelector('#start-screen .btn') || 
                        document.getElementById('start-journey-btn');
        this.mainContent = document.getElementById('main-content') || document.querySelector('.container');
        this.hasStarted = false;

        this.init();
    }

    init() {
        this.initEventListeners();
        this.setupTreeBloomCallback();
    }

    initEventListeners() {
        // If start button is found, attach event, otherwise allow clicking the whole overlay
        if (this.startBtn) {
            this.startBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.startExperience();
            });
        }

        if (this.landingOverlay) {
            this.landingOverlay.addEventListener('click', () => {
                if (!this.hasStarted) {
                    this.startExperience();
                }
            });
        }
    }

    startExperience() {
        if (this.hasStarted) return;
        this.hasStarted = true;

        // 1. Hide/Fade landing overlay
        if (this.landingOverlay) {
            this.landingOverlay.style.transition = 'opacity 0.8s ease, visibility 0.8s ease';
            this.landingOverlay.style.opacity = '0';
            this.landingOverlay.style.visibility = 'hidden';

            setTimeout(() => {
                this.landingOverlay.style.display = 'none';
            }, 800);
        }

        // 2. Reveal main interactive content container
        if (this.mainContent) {
            this.mainContent.classList.add('active');
            this.mainContent.style.display = 'block';
        }

        // 3. Start Background Music
        if (window.musicController && typeof window.musicController.play === 'function') {
            window.musicController.play();
        }

        // 4. Start Floating Particle Engine
        if (window.particleSystem && typeof window.particleSystem.start === 'function') {
            window.particleSystem.start();
        }

        // 5. Initialize Auto-typing messages
        this.initTypingEffect();
    }

    initTypingEffect() {
        const loveMessages = [
            "Welcome to our beautiful space...",
            "Every moment with you is a cherished memory.",
            "You bring color and joy into my life every single day.",
            "Happy Birthday, my love! ❤️"
        ];

        if (window.TypingEngine) {
            const typist = new window.TypingEngine('typing-text', loveMessages, {
                typeSpeed: 60,
                deleteSpeed: 35,
                delayBetween: 2500,
                loop: true
            });
            typist.start();
        }
    }

    setupTreeBloomCallback() {
        if (window.treeEngine && typeof window.treeEngine.onBloomComplete === 'function') {
            window.treeEngine.onBloomComplete(() => {
                if (window.fireworksEngine && typeof window.fireworksEngine.burst === 'function') {
                    window.fireworksEngine.burst(window.innerWidth / 2, window.innerHeight * 0.35, 70);
                }
            });
        }
    }
}

// Global Orchestrator Initialization
if (typeof window !== 'undefined') {
    window.AppController = AppController;

    document.addEventListener('DOMContentLoaded', () => {
        window.appController = new AppController();
    });
}
// বেলুন গেম শুরু করার নিয়ম
document.addEventListener('DOMContentLoaded', () => {
    // বেলুন ইঞ্জিনের ইন্সট্যান্স তৈরি
    const balloonGame = new BalloonEngine();

    // গেম স্টার্ট করা (সব বেলুন পপ হলে তোর মেইন ফাংশন রান করবে)
    balloonGame.start(() => {
        console.log("All balloons popped! Starting main birthday tree/animation...");
        
        // এখানে তোর মেইন অ্যানিমেশন বা হার্ট-ট্রি চালুর আগের কোনো ফাংশন থাকলে সেটা কল করতে পারিস
        // উদাহরণ: startMainTreeAnimation();
    });
});