/**
 * ============================================================================
 * js/gallery.js - Photo Gallery & Interactive Lightbox Engine
 * ============================================================================
 */

'use strict';

class GalleryController {
    constructor(galleryContainerId = 'photo-gallery', lightboxId = 'lightbox-modal') {
        this.gallery = document.getElementById(galleryContainerId);
        this.lightbox = document.getElementById(lightboxId);
        this.lightboxImg = this.lightbox ? this.lightbox.querySelector('.lightbox-image') : null;
        this.lightboxCaption = this.lightbox ? this.lightbox.querySelector('.lightbox-caption') : null;
        this.closeBtn = this.lightbox ? this.lightbox.querySelector('.lightbox-close') : null;

        this.images = [];
        this.currentIndex = 0;

        this.init();
    }

    init() {
        if (!this.gallery) {
            console.warn('GalleryController: Gallery container not found.');
            return;
        }

        this.images = Array.from(this.gallery.querySelectorAll('.gallery-item img'));
        this.initEventListeners();
    }

    initEventListeners() {
        this.images.forEach((img, index) => {
            img.addEventListener('click', () => this.openLightbox(index));
        });

        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.closeLightbox());
        }

        if (this.lightbox) {
            this.lightbox.addEventListener('click', (e) => {
                if (e.target === this.lightbox) {
                    this.closeLightbox();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (!this.lightbox || !this.lightbox.classList.contains('active')) return;

            if (e.key === 'Escape') this.closeLightbox();
            if (e.key === 'ArrowRight') this.nextImage();
            if (e.key === 'ArrowLeft') this.prevImage();
        });
    }

    openLightbox(index) {
        if (!this.lightbox || !this.images[index]) return;

        this.currentIndex = index;
        const targetImg = this.images[index];

        if (this.lightboxImg) {
            this.lightboxImg.src = targetImg.src;
            this.lightboxImg.alt = targetImg.alt || 'Memory Image';
        }

        if (this.lightboxCaption) {
            this.lightboxCaption.textContent = targetImg.alt || targetImg.dataset.caption || '';
        }

        this.lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        if (!this.lightbox) return;

        this.lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    nextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.openLightbox(this.currentIndex);
    }

    prevImage() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.openLightbox(this.currentIndex);
    }
}

// Global initialization
if (typeof window !== 'undefined') {
    window.GalleryController = GalleryController;

    document.addEventListener('DOMContentLoaded', () => {
        window.galleryController = new GalleryController('photo-gallery', 'lightbox-modal');
    });
}