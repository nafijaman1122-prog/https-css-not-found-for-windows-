document.addEventListener("DOMContentLoaded", function () {
    // Audio Player & Start Button Selection
    const bgmPlayer = document.getElementById("bgm-player");
    const musicToggle = document.getElementById("music-toggle");
    const startBtn = document.getElementById("start-btn");

    // Start Journey বাটন চাপলেই গান বাজানো শুরু হবে
    if (startBtn) {
        startBtn.addEventListener("click", function () {
            if (bgmPlayer) {
                bgmPlayer.play().then(() => {
                    if (musicToggle) musicToggle.classList.remove("paused");
                }).catch(err => {
                    console.log("Autoplay issue handled: ", err);
                });
            }
        });
    }

    // টপ-রাইটের 🎵 আইকন/বাটন দিয়ে গান পজ বা প্লে করা
    if (musicToggle && bgmPlayer) {
        musicToggle.addEventListener("click", function () {
            if (bgmPlayer.paused) {
                bgmPlayer.play();
                musicToggle.classList.remove("paused");
            } else {
                bgmPlayer.pause();
                musicToggle.classList.add("paused");
            }
        });
    }

    // ব্যাকগ্রাউন্ডের ব্যাকআপ অটোপ্লে আনলকার (যে কোনো ফার্স্ট টাচে চালু হবে)
    document.addEventListener("click", function startOnUserClick() {
        if (bgmPlayer && bgmPlayer.paused) {
            bgmPlayer.play().then(() => {
                if (musicToggle) musicToggle.classList.remove("paused");
            }).catch(() => {});
        }
        document.removeEventListener("click", startOnUserClick);
    }, { once: true });
});