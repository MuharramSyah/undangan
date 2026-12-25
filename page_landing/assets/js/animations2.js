/**
 * Animation Effects Module
 * Handles AOS (Animate On Scroll) initialization and custom animations
 */

class AnimationManager {
    constructor() {
        this.aosConfig = {
            once: false,
            duration: 1000,
            offset: 50,
            delay: 50
        };
        
        this.init();
    }

    init() {
        // Wait for AOS library to be loaded
        this.waitForAOS(() => {
            this.initializeAOS();
        });
    }

    waitForAOS(callback) {
        if (typeof AOS !== 'undefined') {
            callback();
        } else {
            setTimeout(() => {
                this.waitForAOS(callback);
            }, 100);
        }
    }

    initializeAOS() {
        try {
            AOS.init(this.aosConfig);
            console.log('AOS initialized with config:', this.aosConfig);
        } catch (error) {
            console.error('Error initializing AOS:', error);
        }
    }

    // Method to refresh AOS (useful after dynamic content loading)
    refresh() {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
    }

    // Method to refresh AOS hard (complete re-initialization)
    refreshHard() {
        if (typeof AOS !== 'undefined') {
            AOS.refreshHard();
        }
    }

    // Method to update AOS configuration
    updateConfig(newConfig) {
        this.aosConfig = { ...this.aosConfig, ...newConfig };
        if (typeof AOS !== 'undefined') {
            AOS.init(this.aosConfig);
        }
    }

    // Custom animation for countdown timer
    startCountdown(targetDate) {
        const countdownElements = {
            days: document.querySelector('.countdown-days'),
            hours: document.querySelector('.countdown-hours'),
            minutes: document.querySelector('.countdown-minutes'),
            seconds: document.querySelector('.countdown-seconds')
        };

        const updateCountdown = () => {
            const now = new Date().getTime();
            const target = new Date(targetDate).getTime();
            const distance = target - now;

            if (distance > 0) {
                const days = Math.floor(distance / (1000 * 60 * 60 * 24));
                const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((distance % (1000 * 60)) / 1000);

                if (countdownElements.days) countdownElements.days.textContent = days;
                if (countdownElements.hours) countdownElements.hours.textContent = hours;
                if (countdownElements.minutes) countdownElements.minutes.textContent = minutes;
                if (countdownElements.seconds) countdownElements.seconds.textContent = seconds;
            } else {
                // Countdown finished
                Object.values(countdownElements).forEach(el => {
                    if (el) el.textContent = '0';
                });
            }
        };

        // Update immediately and then every second
        updateCountdown();
        return setInterval(updateCountdown, 1000);
    }

    // Method to add custom animations
    addCustomAnimation(selector, animationClass, delay = 0) {
        setTimeout(() => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                el.classList.add(animationClass);
            });
        }, delay);
    }

    // Method to remove animations
    removeAnimation(selector, animationClass) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.classList.remove(animationClass);
        });
    }
}

// Initialize animation manager
document.addEventListener('DOMContentLoaded', () => {
    window.animationManager = new AnimationManager();
});

// Fallback for immediate execution
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.animationManager) {
            window.animationManager = new AnimationManager();
        }
    });
} else {
    window.animationManager = new AnimationManager();
}