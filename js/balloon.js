/**
 * Balloon Pop & Surprise Reveal Engine
 */

class BalloonEngine {
    constructor() {
        this.overlay = document.getElementById('balloon-overlay');
        this.container = document.getElementById('balloon-container');
        this.gifModal = document.getElementById('gif-modal');
        this.revealGif = document.getElementById('reveal-gif');
        this.revealCaption = document.getElementById('reveal-caption');
        this.nextBtn = document.getElementById('next-balloon-btn');
        this.popSound = document.getElementById('pop-sound');

        // তোর আইডিয়া অনুযায়ী GIF ও মেসেজের লিস্ট
        this.surprises = [
            {
                gif: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExc2p4Y2t5cmRkeTl3Z2EybXk0OHUydDV4ZWx1bzhqNXBsdWRyeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/L3X9GvEGEPfIk/giphy.gif',
                caption: "You make my world so colorful! 🌈"
            },
            {
                gif: 'https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif',
                caption: "You are the sweetest part of my life! 🍬"
            },
            {
                gif: 'https://media.giphy.com/media/131tYQapOdbN3G/giphy.gif',
                caption: "Keep smiling always! 😊"
            },
            {
                gif: 'https://media.giphy.com/media/K1tgb1IUeBOXS/giphy.gif',
                caption: "Sending you endless love & warmth! 💖"
            },
            {
                gif: 'https://media.giphy.com/media/l41jw3Mde44Ie1K0/giphy.gif',
                caption: "Ready for the big reveal? Let's go! 🎉"
            }
        ];

        this.poppedCount = 0;
        this.totalBalloons = 0;
        this.onCompleteCallback = null;

        this.init();
    }

    init() {
        if (!this.container) return;

        const balloons = this.container.querySelectorAll('.balloon');
        this.totalBalloons = balloons.length;

        // প্রতিটি বেলুনে ক্লিক ইভেন্ট
        balloons.forEach((balloon, index) => {
            balloon.addEventListener('click', () => this.popBalloon(balloon, index));
        });

        // "Next" বাটনে ক্লিক করলে মোডাল বন্ধ হবে
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.closeModal());
        }
    }

    popBalloon(balloon, index) {
        if (balloon.classList.contains('popped')) return;

        // বেলুন ফুটানোর সাউন্ড
        if (this.popSound) {
            this.popSound.currentTime = 0;
            this.popSound.play().catch(() => {});
        }

        // বেলুন হাইড করা
        balloon.classList.add('popped');
        balloon.style.visibility = 'hidden';

        // সারপ্রাইজ দেখানো
        this.showSurprise(index);
    }

    showSurprise(index) {
        const data = this.surprises[index % this.surprises.length];

        if (this.revealGif && this.revealCaption && this.gifModal) {
            this.revealGif.src = data.gif;
            this.revealCaption.textContent = data.caption;
            this.gifModal.classList.remove('hidden');
        }
    }

    closeModal() {
        if (this.gifModal) {
            this.gifModal.classList.add('hidden');
        }

        this.poppedCount++;

        // সব বেলুন ফুটানো শেষ হলে পরের স্টেজে যাবে
        if (this.poppedCount >= this.totalBalloons) {
            this.finishGame();
        }
    }

    finishGame() {
        if (this.overlay) {
            this.overlay.classList.add('hidden');
        }

        // গেম শেষ হলে মেইন স্ক্রিন চালু করার জন্য
        if (typeof this.onCompleteCallback === 'function') {
            this.onCompleteCallback();
        }
    }

    start(onComplete) {
        this.onCompleteCallback = onComplete;
        if (this.overlay) {
            this.overlay.classList.remove('hidden');
        }
    }
}

// Global scope এ এক্সপোর্ট করা
window.BalloonEngine = BalloonEngine;
document.addEventListener('DOMContentLoaded', () => {
    const balloons = document.querySelectorAll('.balloon');
    const polaroidModal = document.getElementById('polaroid-modal');
    const nextBalloonBtn = document.getElementById('next-balloon-btn');
    const polaroidCaption = document.getElementById('polaroid-caption');

    // GIF Captions array
    const captions = [
        "You are my favourite person in the whole world 🌍❤️",
        "You make every ordinary moment feel like magic ✨",
        "I am so incredibly lucky you are in my life 🐾💖",
        "Your smile is my absolute favourite thing in the universe 🎂🌹"
    ];

    balloons.forEach(balloon => {
        balloon.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id') || 0;
            
            // Hide clicked balloon
            e.target.style.visibility = 'hidden';

            // Update caption
            if (polaroidCaption) {
                polaroidCaption.innerText = captions[id % captions.length];
            }

            // Show Polaroid Modal
            if (polaroidModal) {
                polaroidModal.classList.remove('hidden');
            }
        });
    });

    if (nextBalloonBtn) {
        nextBalloonBtn.addEventListener('click', () => {
            if (polaroidModal) {
                polaroidModal.classList.add('hidden');
            }
        });
    }
});