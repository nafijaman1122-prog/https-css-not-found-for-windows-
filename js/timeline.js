/**
 * ============================================================================
 * js/timeline.js - Interactive Story Timeline & Scroll Animations
 * ============================================================================
 */

'use strict';

class TimelineController {
    constructor(containerId = 'timeline-container') {
        this.container = document.getElementById(containerId);
        this.cards = [];
        this.observer = null;

        this.init();
    }

    init() {
        if (!this.container) {
            console.warn('TimelineController: Container not found.');
            return;
        }

        this.cards = Array.from(this.container.querySelectorAll('.timeline-card, .memory-card'));
        this.setupIntersectionObserver();
    }

    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.15
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    // Optionally unobserve after animating once
                    // this.observer.unobserve(entry.target);
                }
            });
        }, options);

        this.cards.forEach(card => {
            this.observer.observe(card);
        });
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
    }
}

// Global initialization
if (typeof window !== 'undefined') {
    window.TimelineController = TimelineController;

    document.addEventListener('DOMContentLoaded', () => {
        window.timelineController = new TimelineController('timeline-container');
    });
}