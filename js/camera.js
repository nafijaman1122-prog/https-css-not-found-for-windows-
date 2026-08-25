/**
 * ============================================================================
 * js/camera.js - Photo Frame & Interactive Flash Effect
 * ============================================================================
 */

'use strict';

class CameraController {
    constructor(triggerBtnId = 'snap-btn', flashOverlayId = 'camera-flash') {
        this.triggerBtn = document.getElementById(triggerBtnId);
        this.flashOverlay = document.getElementById(flashOverlayId);

        this.init();
    }

    init() {
        if (!this.triggerBtn) {
            console.warn('CameraController: Camera trigger button not found.');
            return;
        }

        this.initEventListeners();
    }

    initEventListeners() {
        this.triggerBtn.addEventListener('click', () => this.takeSnapshot());
    }

    takeSnapshot() {
        // Trigger camera flash visual feedback
        if (this.flashOverlay) {
            this.flashOverlay.classList.add('active');
            setTimeout(() => {
                this.flashOverlay.classList.remove('active');
            }, 300);
        }

        // Trigger celebratory particles
        if (window.fireworksEngine && typeof window.fireworksEngine.burst === 'function') {
            window.fireworksEngine.burst(window.innerWidth / 2, window.innerHeight / 2, 40);
        }
    }
}

// Global initialization
if (typeof window !== 'undefined') {
    window.CameraController = CameraController;

    document.addEventListener('DOMContentLoaded', () => {
        window.cameraController = new CameraController('snap-btn', 'camera-flash');
    });
}
document.addEventListener('DOMContentLoaded', () => {
    const startBtn = document.getElementById('start-btn');
    const startScreen = document.getElementById('start-screen');
    const smileScreen = document.getElementById('smile-screen');
    const cameraFlash = document.getElementById('camera-flash');
    const cutenessScreen = document.getElementById('cuteness-screen');
    const cutenessCounter = document.getElementById('cuteness-counter');
    const progressBar = document.getElementById('progress-bar');
    const cutenessSubtitle = document.getElementById('cuteness-subtitle');
    const viewStage = document.getElementById('view-stage');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            // Step 1: Hide Start Screen & Show Smile Screen
            startScreen.classList.add('hidden');
            smileScreen.classList.remove('hidden');

            // Step 2: Trigger Camera Flash
            setTimeout(() => {
                cameraFlash.classList.add('flash-active');
                setTimeout(() => {
                    cameraFlash.classList.remove('flash-active');
                    smileScreen.classList.add('hidden');
                    cutenessScreen.classList.remove('hidden');
                    
                    // Step 3: Run Cuteness Meter Sequence
                    runCutenessMeter();
                }, 300);
            }, 1800);
        });
    }

    function runCutenessMeter() {
        let percent = 0;
        
        // 20%
        setTimeout(() => {
            percent = 20;
            updateMeter(percent);
        }, 500);

        // 50%
        setTimeout(() => {
            percent = 50;
            updateMeter(percent);
        }, 1200);

        // 100%
        setTimeout(() => {
            percent = 100;
            updateMeter(percent);
            cutenessSubtitle.innerText = "MAXIMUM REACHED. OR IS IT... ∞";
            
            // Step 4: Show Main Stage after 1.5 seconds
            setTimeout(() => {
                cutenessScreen.classList.add('hidden');
                viewStage.classList.remove('hidden');
                
                // Trigger typewriter message
                if (typeof runTypewriter === 'function') {
                    runTypewriter();
                }
            }, 1800);
        }, 2200);
    }

    function updateMeter(val) {
        if (cutenessCounter) cutenessCounter.innerText = val;
        if (progressBar) progressBar.style.width = val + '%';
    }
});