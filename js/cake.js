/**
 * ============================================================================
 * js/cake.js - Interactive Birthday Cake, Candles, Pop-up & Floating Gallery
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    const cakeWrapper = document.getElementById('cake-wrapper');
    const cakeStage = document.querySelector('.cake-stage');
    const giftStage = document.getElementById('gift-stage');
    const cakeInstruction = document.getElementById('cake-instruction');

    // ব্যাকগ্রাউন্ডের মোট ছবির সংখ্যা (১ থেকে ৮)
    const totalImages = 8;

    // Dynamic Styles for Cake, Pop-up, & Organic Floating Blurred Gallery
    const styleTag = document.createElement('style');
    styleTag.innerHTML = `
        #cake-wrapper {
            position: relative;
            width: 320px;
            height: 280px;
            margin: 20px auto;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-end;
            cursor: pointer;
        }

        .custom-cake {
            position: relative;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .candle-container {
            position: absolute;
            top: 25px;
            display: flex;
            gap: 22px;
            z-index: 10;
        }

        .candle {
            width: 12px;
            height: 40px;
            background: repeating-linear-gradient(45deg, #fff, #fff 5px, #ff4d6d 5px, #ff4d6d 10px);
            border-radius: 6px;
            position: relative;
            cursor: pointer;
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }

        .flame {
            position: absolute;
            top: -18px;
            left: 50%;
            transform: translateX(-50%);
            width: 14px;
            height: 20px;
            background: radial-gradient(ellipse at bottom, #ffea00 0%, #ff9100 60%, transparent 100%);
            border-radius: 50% 50% 20% 20%;
            box-shadow: 0 0 15px #ff9100, 0 0 25px #ffea00;
            animation: flicker 0.8s infinite alternate;
        }

        .flame.off { display: none !important; }

        @keyframes flicker {
            0% { transform: translateX(-50%) scale(1); opacity: 0.9; }
            100% { transform: translateX(-50%) scale(1.15); opacity: 1; }
        }

        .cake-layer {
            border-radius: 18px;
            box-shadow: inset 0 -8px 0 rgba(0,0,0,0.08), 0 10px 25px rgba(255, 77, 109, 0.25);
            position: relative;
            background: linear-gradient(135deg, #ff85a1, #ff4d6d);
            border: 3px solid #ffffff;
        }

        .layer-top { width: 140px; height: 55px; z-index: 3; background: linear-gradient(135deg, #ffb3c1, #ff758f); }
        .layer-middle { width: 210px; height: 65px; z-index: 2; margin-top: -10px; }
        .layer-bottom { width: 280px; height: 75px; z-index: 1; margin-top: -10px; background: linear-gradient(135deg, #c9184a, #ff4d6d); }

        .cake-layer::before {
            content: '';
            position: absolute;
            top: 0; left: 0; width: 100%; height: 18px;
            background: #ffffff;
            border-radius: 15px 15px 10px 10px;
        }

        .cake-plate {
            width: 330px; height: 18px;
            background: #ffffff;
            border-radius: 50px;
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
            margin-top: -5px;
            border: 2px solid #ffe5ec;
        }

        /* Animated Celebration Title */
        .hbd-celebration-title {
            font-family: 'Great Vibes', 'Dancing Script', cursive;
            font-size: 3.2rem;
            color: #ff4d6d;
            text-align: center;
            margin-top: 15px;
            opacity: 0;
            transform: scale(0.6) translateY(20px);
            transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            text-shadow: 0 0 20px rgba(255, 77, 109, 0.6), 0 0 40px rgba(255, 255, 255, 0.9);
            pointer-events: none;
        }

        .hbd-celebration-title.show {
            opacity: 1;
            transform: scale(1) translateY(0);
            animation: pulseHbd 1.5s infinite alternate ease-in-out;
        }

        @keyframes pulseHbd {
            0% { transform: scale(1); filter: drop-shadow(0 0 10px #ff4d6d); }
            100% { transform: scale(1.06); filter: drop-shadow(0 0 25px #ff758f); }
        }

        /* 5-SECOND TRANSITION POP-UP MODAL */
        #pre-message-popup {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(30, 10, 20, 0.82);
            backdrop-filter: blur(14px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.6s ease;
        }

        #pre-message-popup.show {
            opacity: 1;
            pointer-events: auto;
        }

        .pre-popup-card {
            background: rgba(255, 255, 255, 0.95);
            border: 2px solid #ff758f;
            border-radius: 28px;
            padding: 35px 30px;
            text-align: center;
            max-width: 420px;
            width: 88%;
            box-shadow: 0 20px 50px rgba(255, 77, 109, 0.45), 0 0 30px rgba(255, 255, 255, 0.8);
            transform: scale(0.8);
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        #pre-message-popup.show .pre-popup-card {
            transform: scale(1);
        }

        .popup-heart-icon {
            font-size: 3rem;
            animation: pulseHeartIcon 1.2s infinite alternate;
            margin-bottom: 12px;
        }

        @keyframes pulseHeartIcon {
            0% { transform: scale(0.9); }
            100% { transform: scale(1.15); }
        }

        .popup-heading {
            font-family: 'Dancing Script', cursive;
            font-size: 2.2rem;
            color: #ff4d6d;
            margin-bottom: 10px;
        }

        .popup-desc {
            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 1rem;
            color: #590d22;
            font-weight: 500;
            line-height: 1.5;
            margin-bottom: 22px;
        }

        .popup-timer-bar {
            width: 100%;
            height: 6px;
            background: rgba(255, 117, 143, 0.25);
            border-radius: 10px;
            overflow: hidden;
            position: relative;
        }

        .popup-progress-fill {
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg, #ff4d6d, #ff758f, #ffb703);
            border-radius: 10px;
        }

        #pre-message-popup.show .popup-progress-fill {
            animation: fillTimer 5.2s linear forwards;
        }

        @keyframes fillTimer {
            0% { width: 0%; }
            100% { width: 100%; }
        }

        /* MAIN SHAYARI PAGE & FLOATING IMAGES */
        #shayari-page {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(20, 8, 15, 0.78);
            backdrop-filter: blur(12px);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 999;
            opacity: 0;
            pointer-events: none;
            overflow: hidden;
            transition: opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        #shayari-page.show {
            opacity: 1;
            pointer-events: auto;
        }

        /* Floating Blurred Image Container Behind Card */
        .blur-images-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
        }

        .floating-blur-img {
            position: absolute;
            border-radius: 20px;
            object-fit: cover;
            filter: blur(6px) brightness(0.85);
            opacity: 0.75;
            box-shadow: 0 15px 35px rgba(0,0,0,0.45);
            transition: filter 0.3s ease;
            animation-iteration-count: infinite;
            animation-timing-function: ease-in-out;
        }

        /* ৪ ধরণের স্মুথ অর্গানিক ফ্লোটিং অ্যানিমেশন */
        @keyframes floatWander1 {
            0%   { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
            33%  { transform: translate(25px, -35px) rotate(calc(var(--rot-start) + 6deg)) scale(1.05); }
            66%  { transform: translate(-20px, 20px) rotate(calc(var(--rot-start) - 4deg)) scale(0.96); }
            100% { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
        }

        @keyframes floatWander2 {
            0%   { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
            33%  { transform: translate(-30px, 25px) rotate(calc(var(--rot-start) - 6deg)) scale(1.04); }
            66%  { transform: translate(25px, -20px) rotate(calc(var(--rot-start) + 5deg)) scale(0.97); }
            100% { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
        }

        @keyframes floatWander3 {
            0%   { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
            50%  { transform: translate(30px, 30px) rotate(calc(var(--rot-start) + 8deg)) scale(1.06); }
            100% { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
        }

        @keyframes floatWander4 {
            0%   { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
            50%  { transform: translate(-25px, -30px) rotate(calc(var(--rot-start) - 7deg)) scale(0.95); }
            100% { transform: translate(0, 0) rotate(var(--rot-start)) scale(1); }
        }

        .shayari-card {
            position: relative;
            z-index: 10;
            background: linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(255, 240, 243, 0.98));
            border-radius: 30px;
            padding: 35px 28px;
            text-align: center;
            max-width: 500px;
            width: 90%;
            max-height: 82vh;
            overflow-y: auto;
            box-shadow: 0 25px 60px rgba(255, 77, 109, 0.45), 0 0 30px rgba(255, 182, 193, 0.6);
            border: 2.5px solid rgba(255, 119, 143, 0.6);
            transform: scale(0.9);
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        #shayari-page.show .shayari-card {
            transform: scale(1);
        }

        .shayari-card::-webkit-scrollbar {
            width: 6px;
        }
        .shayari-card::-webkit-scrollbar-thumb {
            background: #ff758f;
            border-radius: 10px;
        }

        .shayari-title {
            font-size: 1.8rem;
            margin-bottom: 10px;
            animation: pulseGlow 2s infinite alternate;
        }

        @keyframes pulseGlow {
            0% { transform: scale(1); filter: drop-shadow(0 0 2px #ff4d6d); }
            100% { transform: scale(1.1); filter: drop-shadow(0 0 10px #ff4d6d); }
        }

        .shayari-text {
            color: #4a0018;
            font-size: 1.02rem;
            line-height: 1.8;
            font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
            font-weight: 500;
            margin: 15px 0;
            text-align: left;
            white-space: pre-line;
            word-break: break-word;
        }

        .cursor {
            display: inline-block;
            width: 3px;
            height: 1.1rem;
            background-color: #ff4d6d;
            animation: blink 0.7s infinite;
            vertical-align: middle;
            margin-left: 2px;
        }

        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }

        .gift-btn {
            background: linear-gradient(135deg, #ff4d6d, #c9184a);
            color: white;
            border: none;
            padding: 14px 32px;
            font-size: 1.05rem;
            font-weight: 600;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 10px 25px rgba(255, 77, 109, 0.5);
            transition: all 0.3s ease;
            opacity: 0;
            pointer-events: none;
            margin-top: 15px;
        }

        .gift-btn.show {
            opacity: 1;
            pointer-events: auto;
        }

        .gift-btn:hover { 
            transform: translateY(-3px) scale(1.04);
            box-shadow: 0 15px 30px rgba(255, 77, 109, 0.7);
        }
    `;
    document.head.appendChild(styleTag);

    // Cake Structure
    if (cakeWrapper) {
        cakeWrapper.innerHTML = `
            <div class="candle-container">
                <div class="candle"><div class="flame lit"></div></div>
                <div class="candle"><div class="flame lit"></div></div>
                <div class="candle"><div class="flame lit"></div></div>
            </div>
            <div class="custom-cake">
                <div class="cake-layer layer-top"></div>
                <div class="cake-layer layer-middle"></div>
                <div class="cake-layer layer-bottom"></div>
                <div class="cake-plate"></div>
            </div>
        `;
    }

    // Happy Birthday Title
    const hbdTitle = document.createElement('div');
    hbdTitle.className = 'hbd-celebration-title';
    hbdTitle.innerHTML = '🎉 Happy Birthday, My Love! 💖 🎂';
    if (cakeStage) {
        cakeStage.appendChild(hbdTitle);
    }

    // 1. Pop-up Modal Element
    const preMessagePopup = document.createElement('div');
    preMessagePopup.id = 'pre-message-popup';
    preMessagePopup.innerHTML = `
        <div class="pre-popup-card">
            <div class="popup-heart-icon">💌 ✨ 💖</div>
            <h3 class="popup-heading">A Special Letter For You...</h3>
            <p class="popup-desc">Hold your breath, baby! A message straight from my heart is opening in a few seconds... 💕</p>
            <div class="popup-timer-bar">
                <div class="popup-progress-fill"></div>
            </div>
        </div>
    `;
    document.body.appendChild(preMessagePopup);

    // 2. Shayari Modal with Background Blur Container
    const shayariModal = document.createElement('div');
    shayariModal.id = 'shayari-page';
    shayariModal.innerHTML = `
        <div class="blur-images-container" id="blur-bg-container"></div>
        <div class="shayari-card">
            <div class="shayari-title">💖 📜 💖</div>
            <div class="shayari-text"><span id="typewriter"></span><span class="cursor"></span></div>
            <button id="goto-gift-btn" class="gift-btn">Open Surprise Gift 🎁</button>
        </div>
    `;
    document.body.appendChild(shayariModal);

    // ৮টি ছবির জন্য স্ক্রিনের চারপাশে ছড়িয়ে-ছিটিয়ে পজিশন ম্যাপিং
    const scatteredSlots = [
        { top: 5,  left: 6,   anim: 'floatWander1', duration: 11 }, // Top-Left
        { top: 4,  left: 42,  anim: 'floatWander2', duration: 13 }, // Top-Center
        { top: 6,  left: 78,  anim: 'floatWander3', duration: 10 }, // Top-Right
        { top: 38, left: 3,   anim: 'floatWander4', duration: 12 }, // Mid-Left
        { top: 36, left: 82,  anim: 'floatWander1', duration: 14 }, // Mid-Right
        { top: 68, left: 6,   anim: 'floatWander2', duration: 11 }, // Bottom-Left
        { top: 72, left: 45,  anim: 'floatWander3', duration: 13 }, // Bottom-Center
        { top: 66, left: 79,  anim: 'floatWander4', duration: 12 }  // Bottom-Right
    ];

    const bgContainer = document.getElementById('blur-bg-container');
    if (bgContainer) {
        for (let i = 1; i <= totalImages; i++) {
            const img = document.createElement('img');
            img.src = `./assets/images/${i}.jpg`;
            img.className = 'floating-blur-img';

            const slot = scatteredSlots[i - 1] || { top: 50, left: 50, anim: 'floatWander1', duration: 10 };

            // স্ক্রিনে হালকা বৈচিত্র্য আনার জন্য সাইজ ও অ্যাঙ্গেল রেন্ডমাইজ করা
            const width = Math.floor(Math.random() * 25) + 140; // 140px - 165px
            const height = Math.floor(width * 1.25);
            const rotStart = (Math.random() * 24 - 12) + 'deg';
            const delay = (Math.random() * 3).toFixed(1) + 's';

            img.style.width = `${width}px`;
            img.style.height = `${height}px`;
            img.style.top = `${slot.top}%`;
            img.style.left = `${slot.left}%`;
            img.style.setProperty('--rot-start', rotStart);
            img.style.animationName = slot.anim;
            img.style.animationDuration = `${slot.duration}s`;
            img.style.animationDelay = delay;

            img.onerror = function() {
                this.style.display = 'none';
            };

            bgContainer.appendChild(img);
        }
    }

    // Shayari Text
    const shayariText = `Ami tomake shudhu amar girlfriend hisebe chai na, ami chai tumi amar moner shanti hou. Emon ekjon manush hou, jar pashe thakle prithibir shob dukkho ar chinta kichukhoner jonno bhule thaka jay. Ami emon ekta bhalobasha chai, jekhane keu kauke chere jawar kotha bhabbe na, jekhane alada hoye jawar voy thakbe na—shudhu dujon manush eke oporke akre dhore eksathe poth cholbe.

Ami shudhu ekta relationship chai na, ami chai emon ekjon manush, je amar kharap shomoyeo amar pashe thakbe, je amar bhalo thakar ekta karon hobe. Ei prithibite shobai jokhon chere jete shikhe geche, ami chai tumi shei manush ta hou je theke jabe, je proman korbe—kichu manush shotti shesh porjonto pashe thake. — Marzuk Russell er ekta kotha ase nah je amar ei akla jibone apnare e lagbo kintu apni coila gele amar r bish lagbo nah ami apnr obab e moira jamu … amar o tmak e  lagbe jani nah kn ami atw pagol hoye gesi tmi cole gele amr o bish lagbo nah tmar cole jawa amk ses kore dibe … 

Shotti bolte, ami tomake shudhu bhalobashi na… ami tomake amar shanti, amar safe place, amar apon manush hisebe chai. 💖`;

    function startTypewriter() {
        const target = document.getElementById('typewriter');
        let index = 0;
        target.innerHTML = '';

        const interval = setInterval(() => {
            if (index < shayariText.length) {
                target.innerHTML += shayariText.charAt(index);
                index++;
                
                const card = document.querySelector('.shayari-card');
                if (card) card.scrollTop = card.scrollHeight;
            } else {
                clearInterval(interval);
                document.getElementById('goto-gift-btn').classList.add('show');
            }
        }, 40);
    }

    const updatedCandles = document.querySelectorAll('.candle');
    let blownCandlesCount = 0;
    let isCelebrated = false;

    function blowOutCandle(candle) {
        const flame = candle.querySelector('.flame');
        if (flame && flame.classList.contains('lit')) {
            flame.classList.remove('lit');
            flame.classList.add('off');
            blownCandlesCount++;

            if (blownCandlesCount >= updatedCandles.length && !isCelebrated) {
                isCelebrated = true;

                if (cakeInstruction) {
                    cakeInstruction.style.display = 'none';
                }
                hbdTitle.classList.add('show');

                if (window.fireworksEngine) {
                    window.fireworksEngine.burst(window.innerWidth / 2, window.innerHeight * 0.35, 75);
                    setTimeout(() => {
                        window.fireworksEngine.burst(window.innerWidth * 0.3, window.innerHeight * 0.45, 60);
                    }, 400);
                    setTimeout(() => {
                        window.fireworksEngine.burst(window.innerWidth * 0.7, window.innerHeight * 0.45, 60);
                    }, 800);
                }

                setTimeout(() => {
                    preMessagePopup.classList.add('show');

                    setTimeout(() => {
                        preMessagePopup.classList.remove('show');
                        setTimeout(() => {
                            shayariModal.classList.add('show');
                            startTypewriter();
                        }, 500);
                    }, 5500);

                }, 1500);
            }
        }
    }

    document.getElementById('goto-gift-btn').addEventListener('click', () => {
        shayariModal.classList.remove('show');
        if (cakeStage) cakeStage.classList.add('hidden');
        if (giftStage) {
            giftStage.classList.remove('hidden');
            giftStage.style.display = 'block';
        }
    });

    updatedCandles.forEach(candle => {
        candle.addEventListener('click', (e) => {
            e.stopPropagation();
            blowOutCandle(candle);
        });
    });

    if (cakeWrapper) {
        cakeWrapper.addEventListener('click', () => {
            updatedCandles.forEach(candle => blowOutCandle(candle));
        });
    }
});