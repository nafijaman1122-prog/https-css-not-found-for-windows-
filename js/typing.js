/**
 * ============================================================================
 * js/typing.js - Auto-typing Effect & Romantic Text Controller
 * ============================================================================
 */

'use strict';

class TypingEngine {
    constructor(elementId, messages = [], options = {}) {
        this.element = document.getElementById(elementId);
        this.messages = messages;
        this.options = Object.assign({
            typeSpeed: 50,
            deleteSpeed: 30,
            delayBetween: 2000,
            loop: false,
            onComplete: null
        }, options);

        this.messageIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.timeoutId = null;

        this.init();
    }

    init() {
        if (!this.element) {
            console.warn(`TypingEngine: Element with ID '${this.elementId}' not found.`);
            return;
        }
    }

    start() {
        if (!this.element || this.messages.length === 0) return;
        this.type();
    }

    type() {
        const currentMessage = this.messages[this.messageIndex];

        if (this.isDeleting) {
            this.charIndex--;
            this.element.textContent = currentMessage.substring(0, this.charIndex);
        } else {
            this.charIndex++;
            this.element.textContent = currentMessage.substring(0, this.charIndex);
        }

        let delta = this.options.typeSpeed;

        if (this.isDeleting) {
            delta = this.options.deleteSpeed;
        }

        if (!this.isDeleting && this.charIndex === currentMessage.length) {
            if (this.messageIndex === this.messages.length - 1 && !this.options.loop) {
                if (typeof this.options.onComplete === 'function') {
                    this.options.onComplete();
                }
                return;
            }
            delta = this.options.delayBetween;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.messageIndex = (this.messageIndex + 1) % this.messages.length;
            delta = 500;
        }

        this.timeoutId = setTimeout(() => this.type(), delta);
    }

    stop() {
        if (this.timeoutId) {
            clearTimeout(this.timeoutId);
        }
    }
}

// Global Export
if (typeof window !== 'undefined') {
    window.TypingEngine = TypingEngine;
}