/**
 * Popup Management Module
 * Handles popup opening, closing, and animations
 */

class PopupManager {
    constructor() {
        this.popup = document.getElementById("popup");
        this.closeButton = document.getElementById("popupclose");
        this.fullscreenEnabled = false; // Can be configured

        this.init();
    }

    init() {
        // Show popup on page load
        this.blockScroll();
        setTimeout(() => {
            if (this.popup) {
                this.popup.className = 'show';
            }
        }, 0);

        // Bind close event
        if (this.closeButton) {
            this.closeButton.onclick = () => this.closePopup();
        }
    }
    
    blockScroll() {
        document.body.style.overflow = 'hidden';
        document.body.style.height = '100vh';
        document.body.style.touchAction = 'none'; // penting untuk mobile
        document.documentElement.style.overflow = 'hidden';
    }
    
    enableScroll() {
        document.body.style.overflow = '';
        document.body.style.height = '';
        document.body.style.touchAction = '';
        document.documentElement.style.overflow = '';
    }

    closePopup() {
    if (this.fullscreenEnabled) {
        this.toggleFullscreen();
    }
    
    

    // PLAY SOUND
    const sound = document.getElementById("audio");
    if (sound && sound.play) {
        sound.play().catch(e => console.log("Audio gagal diputar:", e));
    }

    setTimeout(() => {
        this.hidePopup();
        this.showMainContent();
        this.initializeAOS();
        // === PANGGIL ENABLE SCROLL DI SINI ===
        this.enableScroll();
    }, 10);

    // UPDATE RESPON = 2
    var ID_PENERIMA = document.getElementById('id_penerima').value;
    fetch('config/update_respon_buka.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: 'id_penerima=' + encodeURIComponent(ID_PENERIMA)
    })
    .then(res => res.json())
    .then(data => {
        //console.log('Respon update:', data);
    })
    .catch(err => console.error(err));
}

    toggleFullscreen() {
        if (!document.fullscreenElement &&
                !document.mozFullScreenElement &&
                !document.webkitFullscreenElement &&
                !document.msFullscreenElement) {

            // Enter fullscreen
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            } else if (document.documentElement.mozRequestFullScreen) {
                document.documentElement.mozRequestFullScreen();
            } else if (document.documentElement.webkitRequestFullscreen) {
                document.documentElement.webkitRequestFullscreen(Element.ALLOW_KEYBOARD_INPUT);
            } else if (document.documentElement.msRequestFullscreen) {
                document.documentElement.msRequestFullscreen();
            }
        } else {
            // Exit fullscreen
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }
    }

   hidePopup() {
    const blockWhite = document.getElementById('block_white');
    if (blockWhite) {
        blockWhite.style.display = 'none';
    }
    const Target1 = document.getElementById('target1');
    if (Target1) {
        target1.style.display = 'block';
    }

    if (this.popup) {
        this.popup.className = '';
    }

    // === HAPUS BARIS INI ===
    // document.body.style.overflow = 'visible';
    // === GANTI DENGAN RESET SCROLL POSITION SAJA ===
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;

    const topCover = document.querySelector('.top-cover');
    if (topCover) {
        topCover.classList.add('hide');
    }

    // === JANGAN SET OVERFLOW DI SINI, BIARKAN enableScroll() YANG HANDLE ===
}

    showMainContent() {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            mainContent.style.display = 'block';
            
            document.querySelectorAll('.text_cvr').forEach(el => {
                el.classList.add('visible');
            });
            document.querySelectorAll('.floating-text').forEach(el => {
                el.classList.add('visible');
            });
        
            try {
                document.dispatchEvent(new Event('mainContentShown'));
            } catch (e) {
            }
        }
    }

    initializeAOS() {
        setTimeout(() => {
            const targets = document.querySelectorAll("[data-aos]:not(.popup-aos-element)");

            // Hide elements instantly
            targets.forEach(el => {
                el.classList.remove("aos-animate");
                el.style.transition = "opacity 0s";
                el.style.opacity = "0";
            });

            // Restore AOS control after delay
            setTimeout(() => {
                targets.forEach(el => {
                    el.style.transition = "";
                    el.style.removeProperty("opacity");
                });

                // Force reflow
                void document.body.offsetWidth;

                // Refresh AOS
                if (typeof AOS !== 'undefined') {
                    AOS.refreshHard();
                }
            }, 100);
        }, 0);
    }

    // Public method to enable/disable fullscreen
    setFullscreenEnabled(enabled) {
        this.fullscreenEnabled = enabled;
    }
}

// Initialize popup manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.popupManager = new PopupManager();
});

// Fallback for immediate execution
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.popupManager) {
            window.popupManager = new PopupManager();
        }
    });
} else {
    window.popupManager = new PopupManager();
}



function SoundStop() {
    //alert ('eee')
    document.getElementById('btn_play').style.display = 'none';
    document.getElementById('btn_stop').style.display = 'block';
    var sound = document.getElementById("audio");
    sound.pause();
}
function SoundPlay() {
    document.getElementById('btn_play').style.display = 'block';
    document.getElementById('btn_stop').style.display = 'none';
    var sound = document.getElementById("audio");
    sound.play();
}

var sound = document.getElementById("audio");
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        sound.pause();
    } else {
        document.getElementById('btn_play').style.display = 'block';
        document.getElementById('btn_stop').style.display = 'none';
        sound.play();
    }
});