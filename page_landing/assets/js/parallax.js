/**
 * Parallax Effects Module
 * Handles jarallax initialization and parallax effects
 */

class ParallaxManager {
    constructor() {
        this.init();
    }

    init() {
        // Wait for jarallax library to be loaded
        this.waitForJarallax(() => {
            this.initializeParallax();
        });
    }

    waitForJarallax(callback) {
        if (typeof jarallax !== 'undefined') {
            callback();
        } else {
            setTimeout(() => {
                this.waitForJarallax(callback);
            }, 100);
        }
    }

    initializeParallax() {
    try {

        // =========================
        // Default Parallax
        // =========================
        const normalParallax = document.querySelectorAll(".jarallax");
        if (normalParallax.length > 0) {
            jarallax(normalParallax, {
                speed: 0.5, // default effect
                type: 'scroll'
            });
            console.log('Default jarallax initialized:', normalParallax.length);
        }

        // =========================
        // Fixed Style Parallax
        // =========================
        const fixedParallax = document.querySelectorAll(".jarallax-fixed");
        if (fixedParallax.length > 0) {
            jarallax(fixedParallax, {
                speed: 0, // <-- seperti fixed
                type: 'scroll'
            });
            console.log('Fixed jarallax initialized:', fixedParallax.length);
        }

    } catch (error) {
        console.error('Error initializing parallax:', error);
    }
}

    // Method to destroy parallax (useful for cleanup)
    destroy() {
        try {
            if (typeof jarallax !== 'undefined') {
                jarallax(document.querySelectorAll('.jarallax'), 'destroy');
                jarallax(document.querySelectorAll('.jarallax-keep-img'), 'destroy');
            }
        } catch (error) {
            console.error('Error destroying parallax:', error);
        }
    }

    // Method to refresh parallax (useful after content changes)
    refresh() {
        this.destroy();
        setTimeout(() => {
            this.initializeParallax();
        }, 100);
    }
}

// Initialize parallax manager
document.addEventListener('DOMContentLoaded', () => {
    window.parallaxManager = new ParallaxManager();
});

// Fallback for immediate execution
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.parallaxManager) {
            window.parallaxManager = new ParallaxManager();
        }
    });
} else {
    window.parallaxManager = new ParallaxManager();
}