/**
 * Wedding Invitation Configuration
 * Contains all static data for the wedding invitation
 */

const WeddingConfig = {
    // Couple Information
    couple: {
        groom: {
            name: "Ahmad Fauzi",
            fullName: "Ahmad Fauzi",
            parents: {
                father: "Suryanto",
                mother: "Sari Dewi"
            },
            social: {
                instagram: "#",
                facebook: "#"
            },
            photo: "assets/images/groom.jpg" // placeholder
        },
        bride: {
            name: "Siti Nurhaliza",
            fullName: "Siti Nurhaliza",
            parents: {
                father: "Bambang Wijaya",
                mother: "Rina Sari"
            },
            social: {
                instagram: "#",
                facebook: "#"
            },
            photo: "assets/images/bride.jpg" // placeholder
        }
    },

    // Wedding Events
    events: {
        akad: {
            title: "Akad Nikah",
            date: "2024-06-15",
            time: "08:00 - 10:00 WIB",
            venue: "Masjid Al-Ikhlas",
            address: "Jl. Merdeka No. 123, Jakarta Selatan",
            mapUrl: "#"
        },
        resepsi: {
            title: "Resepsi",
            date: "2024-06-15",
            time: "11:00 - 15:00 WIB",
            venue: "Gedung Serbaguna",
            address: "Jl. Kemerdekaan No. 456, Jakarta Selatan",
            mapUrl: "#"
        }
    },

    // Wedding Date for Countdown
    weddingDate: "2024-06-15T08:00:00",

    // Images
    images: {
        cover: "assets/images/1.jpg",
        couple: "assets/images/2.jpg",
        closing: "assets/images/3.jpg",
        background: "assets/images/bg.jpg",
        background2: "assets/images/bg2.jpg",
        logo: "assets/images/logo.png",
        topFrame: "assets/images/top.png"
    },

    // Quotes
    quotes: {
        main: {
            text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang.",
            source: "QS. Ar-Rum: 21"
        }
    },

    // Messages
    messages: {
        welcome: "The Wedding of",
        thankYou: "Terima Kasih",
        thankYouMessage: "Merupakan suatu kehormatan dan kebahagiaan bagi kami, apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.",
        rsvpTitle: "Konfirmasi Kehadiran",
        countdownTitle: "Menuju Hari Bahagia",
        shareMessage: "Bagikan kebahagiaan kami:"
    },

    // Social Media
    socialMedia: {
        facebook: "#",
        twitter: "#",
        instagram: "#",
        whatsapp: "#"
    },

    // Settings
    settings: {
        enableFullscreen: false,
        enableMusic: false,
        musicFile: "assets/audio/wedding-song.mp3",
        enableCountdown: true,
        enableRSVP: true
    },

    // Colors Theme
    theme: {
        primary: "#8B4513",
        secondary: "#2C5530",
        accent: "#FFD700",
        light: "#f5f7fa",
        dark: "#333"
    }
};

// Helper functions to get config data
const getGroomName = () => WeddingConfig.couple.groom.name;
const getBrideName = () => WeddingConfig.couple.bride.name;
const getCoupleNames = () => `${getGroomName()} & ${getBrideName()}`;
const getWeddingDate = () => new Date(WeddingConfig.weddingDate);
const getFormattedWeddingDate = () => {
    const date = getWeddingDate();
    return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = WeddingConfig;
} else {
    window.WeddingConfig = WeddingConfig;
    window.getGroomName = getGroomName;
    window.getBrideName = getBrideName;
    window.getCoupleNames = getCoupleNames;
    window.getWeddingDate = getWeddingDate;
    window.getFormattedWeddingDate = getFormattedWeddingDate;
}