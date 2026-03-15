document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Animation simple au scroll
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card, .opp-box, .hero-content').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "all 0.6s ease-out";
    observer.observe(el);
});

// Video hover play feature
document.querySelectorAll('.product-card.has-video').forEach(card => {
    const video = card.querySelector('video');
    if (video) {
        card.addEventListener('mouseenter', () => {
            card.classList.add('is-playing');
            video.play().catch(e => console.log('Autoplay prevented', e));
        });
        card.addEventListener('mouseleave', () => {
            card.classList.remove('is-playing');
            video.pause();
        });
    }
});

// Language Toggle Logic
const langToggleBtn = document.getElementById('lang-toggle');
const langElements = document.querySelectorAll('.lang-text');
let currentLang = localStorage.getItem('site_lang') || 'fr';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('site_lang', lang);
    
    if (lang === 'ar') {
        document.body.classList.add('lang-ar');
        langToggleBtn.textContent = 'Français';
        document.documentElement.lang = 'ar';
    } else {
        document.body.classList.remove('lang-ar');
        langToggleBtn.textContent = 'العربية';
        document.documentElement.lang = 'fr';
    }

    langElements.forEach(el => {
        if (el.dataset[lang]) {
            el.innerHTML = el.dataset[lang];
        }
    });
}

// Initial setup
setLanguage(currentLang);

langToggleBtn.addEventListener('click', () => {
    setLanguage(currentLang === 'fr' ? 'ar' : 'fr');
});

// Modal Logic & Form Submission
const modal = document.getElementById('application-modal');
const openBtn = document.getElementById('open-modal-btn');
const closeBtn = document.querySelector('.close-btn');
const form = document.getElementById('whatsapp-form');

// Open modal
openBtn.addEventListener('click', () => {
    modal.classList.add('active');
});

// Close modal
function closeModal() {
    modal.classList.remove('active');
    form.reset();
}

closeBtn.addEventListener('click', closeModal);

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Build WhatsApp Link on Submit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const fname = document.getElementById('fname').value;
    const lname = document.getElementById('lname').value;
    const phone = document.getElementById('phone').value;
    const interestElem = document.getElementById('interest');
    const interestValue = interestElem.options[interestElem.selectedIndex].dataset[currentLang] || interestElem.value;
    
    // Construct Msg based on current language
    let message = "";
    if(currentLang === 'ar') {
        message = `مرحباً حسناء،\n\nأود طلب الانضمام والتواصل.\n*الاسم:* ${fname}\n*النسب:* ${lname}\n*رقم الهاتف:* ${phone}\n*مهتم بـ:* ${interestValue}\n\nشكراً لك!`;
    } else {
        message = `Bonjour Hasnae,\n\nJe souhaite vous contacter suite à mon inscription.\n*Prénom:* ${fname}\n*Nom:* ${lname}\n*Téléphone:* ${phone}\n*Intéressé par:* ${interestValue}\n\nMerci !`;
    }
    
    // Encode for URL
    const encodedMessage = encodeURIComponent(message);
    
    window.open(`https://wa.me/message/O2TEVZ7RK4AWN1?text=${encodedMessage}`, '_blank');
    
    // Show confirmation message to the user
    if(currentLang === 'ar') {
        alert("تم تحويلك إلى واتساب لإرسال رسالتك. سنتصل بك في أقرب وقت ممكن!");
    } else {
        alert("Vous avez été redirigé vers WhatsApp pour envoyer votre message. Nous vous contacterons dans les plus brefs délais !");
    }
    
    closeModal();
});
