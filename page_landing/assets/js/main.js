/**
 * Main Application Script
 * Handles initialization and dynamic content population
 */

// Wait for DOM to be fully loaded
$(document).ready(function() {
    initializeApp();
});

/**
 * Initialize the main application
 */
function initializeApp() {
    // Populate dynamic content from config
    populateContent();
    
    // Initialize animations (handled by animations.js automatically)
    // Animation manager will be available as window.animationManager
    
    // Initialize parallax effects (handled by parallax.js automatically)
    // Parallax manager will be available as window.parallaxManager
    
    // Initialize popup functionality (handled by popup.js automatically)
    // Popup manager will be available as window.popupManager
    
    // Initialize countdown timer
    initializeCountdown();
    
    // Initialize event handlers
    initializeEventHandlers();
}

/**
 * Populate content from configuration
 */
function populateContent() {
    // Update couple names
    $('#couple-names').text(`${WeddingConfig.couple.groom.name} & ${WeddingConfig.couple.bride.name}`);
    $('#closing-names').text(`${WeddingConfig.couple.groom.name} & ${WeddingConfig.couple.bride.name}`);
    
    // Update wedding date
    const weddingDateFormatted = formatDate(WeddingConfig.events.weddingDate);
    $('#wedding-date').text(weddingDateFormatted);
    
    // Update quote
    $('#quote-text').html(`"${WeddingConfig.quotes.main.text}"`);
    $('#quote-source').text(WeddingConfig.quotes.main.source);
    
    // Update groom information
    $('#groom-name').text(WeddingConfig.couple.groom.name);
    $('#groom-parents').html(`Putra pertama dari<br>Bapak ${WeddingConfig.couple.groom.parents.father} & Ibu ${WeddingConfig.couple.groom.parents.mother}`);
    
    // Update bride information
    $('#bride-name').text(WeddingConfig.couple.bride.name);
    $('#bride-parents').html(`Putri kedua dari<br>Bapak ${WeddingConfig.couple.bride.parents.father} & Ibu ${WeddingConfig.couple.bride.parents.mother}`);
    
    // Update thank you message
    $('#thank-you-message').text(WeddingConfig.messages.thankYouMessage);
    
    // Populate events information
    populateEvents();
    
    // Update social media links
    updateSocialMediaLinks();
}

/**
 * Populate events information
 */
function populateEvents() {
    const eventsContainer = $('#events-info');
    eventsContainer.empty();
    
    // Akad Nikah
    const akadHtml = `
        <div class="col-md-6 col-12 mb-4">
            <div class="text-center" style="background: rgba(255,255,255,0.1); padding: 40px 30px; border-radius: 15px; backdrop-filter: blur(10px);" data-aos="fade-right" data-aos-delay="300">
                <i class="fa fa-heart" style="font-size: 3rem; color: #fff; margin-bottom: 20px;"></i>
                <h3 class="wedding-title" style="font-size: 2rem; color: #fff; margin-bottom: 20px;">${WeddingConfig.events.akad.title}</h3>
                <div style="margin: 20px 0;">
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-calendar" style="margin-right: 10px;"></i>${WeddingConfig.events.akad.date}</p>
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-clock-o" style="margin-right: 10px;"></i>${WeddingConfig.events.akad.time}</p>
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-map-marker" style="margin-right: 10px;"></i>${WeddingConfig.events.akad.venue}</p>
                    <p style="font-size: 0.9rem; margin: 10px 0; opacity: 0.9;">${WeddingConfig.events.akad.address}</p>
                </div>
                <a href="${WeddingConfig.events.akad.mapUrl}" target="_blank" class="button" style="background: #fff; color: #667eea; margin-top: 20px;">Lihat Lokasi</a>
            </div>
        </div>
    `;
    
    // Resepsi
    const resepsiHtml = `
        <div class="col-md-6 col-12 mb-4">
            <div class="text-center" style="background: rgba(255,255,255,0.1); padding: 40px 30px; border-radius: 15px; backdrop-filter: blur(10px);" data-aos="fade-left" data-aos-delay="600">
                <i class="fa fa-glass" style="font-size: 3rem; color: #fff; margin-bottom: 20px;"></i>
                <h3 class="wedding-title" style="font-size: 2rem; color: #fff; margin-bottom: 20px;">${WeddingConfig.events.resepsi.title}</h3>
                <div style="margin: 20px 0;">
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-calendar" style="margin-right: 10px;"></i>${WeddingConfig.events.resepsi.date}</p>
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-clock-o" style="margin-right: 10px;"></i>${WeddingConfig.events.resepsi.time}</p>
                    <p style="font-size: 1.1rem; margin: 10px 0;"><i class="fa fa-map-marker" style="margin-right: 10px;"></i>${WeddingConfig.events.resepsi.venue}</p>
                    <p style="font-size: 0.9rem; margin: 10px 0; opacity: 0.9;">${WeddingConfig.events.resepsi.address}</p>
                </div>
                <a href="${WeddingConfig.events.resepsi.mapUrl}" target="_blank" class="button" style="background: #fff; color: #764ba2; margin-top: 20px;">Lihat Lokasi</a>
            </div>
        </div>
    `;
    
    eventsContainer.append(akadHtml + resepsiHtml);
}

/**
 * Initialize countdown timer
 */
function initializeCountdown() {
    const countdownContainer = $('#countdown');
    
    function updateCountdown() {
        const now = new Date().getTime();
        const weddingTime = new Date(WeddingConfig.events.weddingDate).getTime();
        const distance = weddingTime - now;
        
        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const countdownHtml = `
                <div class="col-3">
                    <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 5px;">
                        <h3 style="font-size: 2rem; margin: 0; color: #fff;">${days}</h3>
                        <p style="margin: 5px 0 0 0; color: #fff; opacity: 0.9;">Hari</p>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 5px;">
                        <h3 style="font-size: 2rem; margin: 0; color: #fff;">${hours}</h3>
                        <p style="margin: 5px 0 0 0; color: #fff; opacity: 0.9;">Jam</p>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 5px;">
                        <h3 style="font-size: 2rem; margin: 0; color: #fff;">${minutes}</h3>
                        <p style="margin: 5px 0 0 0; color: #fff; opacity: 0.9;">Menit</p>
                    </div>
                </div>
                <div class="col-3">
                    <div style="background: rgba(255,255,255,0.2); padding: 20px; border-radius: 10px; margin: 5px;">
                        <h3 style="font-size: 2rem; margin: 0; color: #fff;">${seconds}</h3>
                        <p style="margin: 5px 0 0 0; color: #fff; opacity: 0.9;">Detik</p>
                    </div>
                </div>
            `;
            
            countdownContainer.html(countdownHtml);
        } else {
            countdownContainer.html('<div class="col-12"><h3 style="color: #fff;">Hari Bahagia Telah Tiba!</h3></div>');
        }
    }
    
    // Update countdown immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

/**
 * Update social media links
 */
function updateSocialMediaLinks() {
    const socialContainer = $('#social-media');
    
    socialContainer.find('.fa-facebook').click(function() {
        window.open(WeddingConfig.socialMedia.facebook, '_blank');
    });
    
    socialContainer.find('.fa-twitter').click(function() {
        const text = encodeURIComponent(`Undangan Pernikahan ${WeddingConfig.couple.groom.name} & ${WeddingConfig.couple.bride.name}`);
        const url = encodeURIComponent(window.location.href);
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
    });
    
    socialContainer.find('.fa-instagram').click(function() {
        window.open(WeddingConfig.socialMedia.instagram, '_blank');
    });
    
    socialContainer.find('.fa-whatsapp').click(function() {
        const text = encodeURIComponent(`Undangan Pernikahan ${WeddingConfig.couple.groom.name} & ${WeddingConfig.couple.bride.name} - ${window.location.href}`);
        window.open(`https://wa.me/?text=${text}`, '_blank');
    });
}

/**
 * Initialize event handlers
 */
function initializeEventHandlers() {
    // RSVP buttons
    $('.button').filter(':contains("Hadir")').click(function() {
        handleRSVP('hadir');
    });
    
    $('.button').filter(':contains("Tidak Hadir")').click(function() {
        handleRSVP('tidak_hadir');
    });
    
    // Send message button
    $('.button').filter(':contains("Kirim Ucapan")').click(function() {
        handleSendMessage();
    });
}

/**
 * Handle RSVP response
 */
function handleRSVP(response) {
    // For now, just show an alert
    // In a real application, this would send data to a server
    const message = response === 'hadir' ? 'Terima kasih atas konfirmasi kehadiran Anda!' : 'Terima kasih atas konfirmasi Anda.';
    alert(message);
}

/**
 * Handle send message
 */
function handleSendMessage() {
    const message = $('textarea').val().trim();
    if (message) {
        // For now, just show an alert
        // In a real application, this would send data to a server
        alert('Terima kasih atas ucapan dan doa Anda!');
        $('textarea').val('');
    } else {
        alert('Mohon isi ucapan terlebih dahulu.');
    }
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('id-ID', options);
}

/**
 * Utility function to refresh all components
 */
function refreshComponents() {
    // Refresh AOS animations
    if (typeof refreshAOS === 'function') {
        refreshAOS();
    }
    
    // Refresh parallax
    if (typeof refreshParallax === 'function') {
        refreshParallax();
    }
}

// Export functions for global access
window.refreshComponents = refreshComponents;
window.handleRSVP = handleRSVP;
window.handleSendMessage = handleSendMessage;