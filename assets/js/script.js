// نظام تبديل اللغة
const langBtn = document.getElementById('lang-switch');
let currentLang = 'ar';

const translations = {
    en: {
        home: "Home",
        work: "Our Work",
        booking: "Booking",
        heroTitle: "Ahlam Karakra",
        heroDesc: "In Ahlam Salon.. You will be the Queen",
        heroBtn: "Book Your Spot Now",
        jobTitle: "Make up Artist | Ahlam Karakra",
        workTitle: "My Latest Work",
        galleryTitle: "Beauty Gallery",
        bookingTitle: "Royal Booking Record",
        namePl: "Full Name",
        phonePl: "Phone Number",
        submitBtn: "Confirm Order",
        success: "Your request has been received successfully!"
    },
    ar: {
        home: "الرئيسية",
        work: "أعمالي",
        booking: "الحجز",
        heroTitle: "أحلام كراكرة",
        heroDesc: "في صالون أحلام.. ستكونين أنتِ الملكة",
        heroBtn: "احجزي مكانكِ الآن",
        jobTitle: "Make up Artist | أحلام كراكرة",
        workTitle: "آخر أعمالي",
        galleryTitle: "معرض الجمال",
        bookingTitle: "سجل الحجوزات الملكي",
        namePl: "الاسم الكامل",
        phonePl: "رقم التواصل",
        submitBtn: "تأكيد الطلب",
        success: "تم استقبال طلبكِ بنجاح!"
    }
};

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    langBtn.innerText = currentLang === 'ar' ? 'English' : 'العربية';
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    
    // تحديث النصوص
    document.querySelector('.nav-links li:nth-child(1) a').innerText = translations[currentLang].home;
    document.querySelector('.nav-links li:nth-child(2) a').innerText = translations[currentLang].work;
    document.querySelector('.nav-links li:nth-child(3) a').innerText = translations[currentLang].booking;
    document.getElementById('hero-title').innerText = translations[currentLang].heroTitle;
    document.getElementById('hero-desc').innerText = translations[currentLang].heroDesc;
    document.getElementById('hero-btn').innerText = translations[currentLang].heroBtn;
    document.getElementById('about-name').innerText = translations[currentLang].jobTitle;
    document.getElementById('video-title').innerText = translations[currentLang].workTitle;
    document.getElementById('gallery-title').innerText = translations[currentLang].galleryTitle;
    document.getElementById('booking-title').innerText = translations[currentLang].bookingTitle;
    document.getElementById('name-field').placeholder = translations[currentLang].namePl;
    document.getElementById('phone-field').placeholder = translations[currentLang].phonePl;
    document.getElementById('submit-btn').innerText = translations[currentLang].submitBtn;
    document.getElementById('toast').innerText = translations[currentLang].success;
});

// نظام الحجز - SheetDB
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = {
        "الاسم": document.getElementById('name-field').value,
        "رقم التواصل": document.getElementById('phone-field').value,
        "التاريخ": this.querySelector('input[type="date"]').value
    };

    fetch('https://sheetdb.io/api/v1/xoem4o1tpn4px', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [formData] })
    }).then(res => {
        if(res.ok) {
            document.getElementById('toast').classList.add('active');
            setTimeout(() => document.getElementById('toast').classList.remove('active'), 4000);
            contactForm.reset();
        }
    });
});