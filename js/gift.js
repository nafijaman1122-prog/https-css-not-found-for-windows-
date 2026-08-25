/**
 * ============================================================================
 * js/gift.js - Smart 3D Animated Gift Box & Romantic Finale Modal
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
  // Inject Smart Styling for Centering, Gift Box 3D & Premium Modal
  const giftStyle = document.createElement("style");
  giftStyle.innerHTML = `
    /* 1. Perfect Screen Centering */
    .celebration-section {
        display: flex !important;
        justify-content: center !important;
        align-items: center !important;
        min-height: 100vh !important;
        width: 100vw !important;
        position: relative !important;
    }

    #gift-stage {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        margin: 0 auto !important;
        text-align: center;
        position: relative;
        z-index: 10;
        animation: fadeInStage 0.8s ease forwards;
    }

    @keyframes fadeInStage {
        0% { opacity: 0; transform: scale(0.8); }
        100% { opacity: 1; transform: scale(1); }
    }

    /* 2. Smart 3D Floating Gift Box */
    .gift-box {
        position: relative;
        width: 140px;
        height: 130px;
        background: linear-gradient(135deg, #ff2a5f 0%, #d90429 100%);
        border-radius: 18px;
        box-shadow: 0 15px 35px rgba(217, 4, 41, 0.4), 0 0 25px rgba(255, 117, 140, 0.5);
        cursor: pointer;
        margin: 25px auto 15px auto;
        animation: smartFloat 3s ease-in-out infinite alternate;
        transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
    }

    .gift-box:hover {
        transform: scale(1.08) rotate(-2deg);
        box-shadow: 0 20px 45px rgba(217, 4, 41, 0.6), 0 0 35px rgba(255, 183, 3, 0.6);
    }

    /* Vertical Golden Ribbon */
    .gift-box::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 0;
        transform: translateX(-50%);
        width: 26px;
        height: 100%;
        background: linear-gradient(135deg, #ffea00 0%, #ff9100 100%);
        border-radius: 2px;
        box-shadow: inset 0 0 5px rgba(0,0,0,0.15);
    }

    /* Smart Gift Lid */
    .gift-lid {
        position: absolute;
        top: -16px;
        left: -8px;
        width: 156px;
        height: 32px;
        background: linear-gradient(135deg, #c9184a 0%, #a4133c 100%);
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.5s ease;
        z-index: 2;
    }

    .gift-lid::before {
        content: '';
        position: absolute;
        left: 50%;
        top: 0;
        transform: translateX(-50%);
        width: 26px;
        height: 100%;
        background: linear-gradient(135deg, #ffea00 0%, #ff9100 100%);
    }

    /* Ribbon Bow */
    .ribbon-bow {
        position: absolute;
        top: -18px;
        left: 50%;
        transform: translateX(-50%);
        width: 44px;
        height: 22px;
        background: linear-gradient(135deg, #ffd000 0%, #ff9e00 100%);
        border-radius: 50% 50% 10% 10%;
        box-shadow: 0 3px 8px rgba(0,0,0,0.2);
    }

    /* Gift Lid Fly-Off Open Effect */
    .gift-box.opened .gift-lid {
        transform: translateY(-90px) rotate(-25deg) scale(0.9);
        opacity: 0;
    }

    @keyframes smartFloat {
        0% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-14px) rotate(1.5deg); }
        100% { transform: translateY(0px) rotate(0deg); }
    }

    /* Smart Text Instruction */
    #gift-instruction {
        font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
        font-size: 1.15rem;
        font-weight: 600;
        color: #c9184a;
        margin-top: 15px;
        text-shadow: 0 2px 10px rgba(255, 182, 193, 0.8);
        animation: textPulse 1.5s infinite alternate;
    }

    @keyframes textPulse {
        0% { opacity: 0.85; transform: scale(0.98); }
        100% { opacity: 1; transform: scale(1.02); }
    }

    /* 3. Finale Modal Structure */
    #letter-modal {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(30, 10, 20, 0.80);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.5s ease;
    }

    #letter-modal.active-modal {
        opacity: 1;
        pointer-events: auto;
    }

    .smart-final-card {
        background: rgba(255, 255, 255, 0.96);
        border: 2.5px solid #ff758f;
        border-radius: 28px;
        box-shadow: 0 25px 60px rgba(255, 77, 109, 0.45), 0 0 35px rgba(255, 255, 255, 0.9);
        padding: 2.2rem 2rem;
        max-width: 400px;
        width: 90%;
        text-align: center;
        position: relative;
        transform: scale(0.7) translateY(30px);
        transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    #letter-modal.active-modal .smart-final-card {
        transform: scale(1) translateY(0);
    }

    .smart-close-btn {
        position: absolute;
        top: 14px;
        right: 18px;
        font-size: 1.8rem;
        color: #8b0032;
        cursor: pointer;
        line-height: 1;
        transition: transform 0.2s ease;
    }

    .smart-close-btn:hover {
        transform: scale(1.2) rotate(90deg);
        color: #ff4d6d;
    }
  `;
  document.head.appendChild(giftStyle);

  const giftBox = document.getElementById("gift-box");
  const letterModal = document.getElementById("letter-modal");

  if (giftBox && letterModal) {
    giftBox.addEventListener("click", function () {
      // 1. Lid Open Animation
      giftBox.classList.add("opened");

      // 2. Multi-Burst Fireworks Celebration
      if (window.fireworksEngine) {
        window.fireworksEngine.burst(window.innerWidth / 2, window.innerHeight * 0.4, 80);
        setTimeout(() => {
          window.fireworksEngine.burst(window.innerWidth * 0.35, window.innerHeight * 0.5, 60);
        }, 300);
        setTimeout(() => {
          window.fireworksEngine.burst(window.innerWidth * 0.65, window.innerHeight * 0.5, 60);
        }, 600);
      }

      // 3. Render Modal Content & Open after 400ms
      setTimeout(() => {
        letterModal.classList.remove("hidden");
        letterModal.classList.add("active-modal");
        letterModal.style.display = "flex";

        letterModal.innerHTML = `
          <div class="smart-final-card">
            <!-- Close Button -->
            <span id="modal-close-btn" class="smart-close-btn">&times;</span>
            
            <!-- Center Animated GIF -->
            <div style="width: 100%; display: flex; justify-content: center; align-items: center; margin-bottom: 1.2rem;">
              <img src="assets/images/my-gif.gif" alt="Surprise GIF" style="
                width: 220px;
                height: 190px;
                object-fit: cover;
                border-radius: 20px;
                box-shadow: 0 10px 25px rgba(255, 77, 109, 0.25);
                border: 3px solid #ffe5ec;
              ">
            </div>

            <!-- Glowing Heart Divider -->
            <div style="font-size: 1.3rem; margin-bottom: 0.8rem; filter: drop-shadow(0 0 5px #ff758f);">💖 ✨ 💖</div>

            <!-- Romantic Message Content -->
            <div style="display: flex; flex-direction: column; gap: 10px;">
              <h2 style="
                color: #ff4d6d;
                font-size: 2.2rem;
                margin: 0;
                font-family: 'Dancing Script', cursive, sans-serif;
                font-weight: 700;
              ">
                I Love You, Baby! 💖
              </h2>
              
              <p style="
                color: #5a0020;
                font-size: 0.98rem;
                margin: 0;
                line-height: 1.5;
                font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
                font-weight: 500;
              ">
                Always stay by my side, and together we will make all our dreams come true! 💫
              </p>
              
              <p style="
                color: #c9184a;
                font-size: 1.05rem;
                margin: 0;
                font-weight: 600;
                font-family: 'Plus Jakarta Sans', 'Poppins', sans-serif;
              ">
                I love you more than words can ever say... 💍✨
              </p>
            </div>
          </div>
        `;

        // Close button click listener
        const closeBtn = document.getElementById("modal-close-btn");
        if (closeBtn) {
          closeBtn.addEventListener("click", function () {
            letterModal.classList.remove("active-modal");
            setTimeout(() => {
              letterModal.style.display = "none";
              letterModal.classList.add("hidden");
              giftBox.classList.remove("opened");
            }, 300);
          });
        }
      }, 400);
    });

    // Backdrop click to close
    letterModal.addEventListener("click", function (e) {
      if (e.target === letterModal) {
        letterModal.classList.remove("active-modal");
        setTimeout(() => {
          letterModal.style.display = "none";
          letterModal.classList.add("hidden");
          giftBox.classList.remove("opened");
        }, 300);
      }
    });
  }
});