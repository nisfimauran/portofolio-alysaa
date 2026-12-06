// Kamus Terjemahan (Bahasa Indonesia & Bahasa Inggris)
const translations = {
    id: {
        nav_about: "Tentang Saya",
        nav_cert: "Sertifikat",
        nav_skills: "Keahlian",
        nav_contact: "Kontak",
        hero_welcome: "Selamat Datang di Portofolio Saya",
        hero_subtitle: "Pelajar Teknik Komputer dan Jaringan (TKJ) yang antusias mengeksplorasi infrastruktur jaringan, administrasi sistem, dan teknologi informasi modern.",
        hero_cta_contact: "Hubungi Saya",
        hero_cta_cert: "Lihat Sertifikat",
        about_title: "Tentang Saya",
        about_tagline: "Profil Singkat & Latar Belakang Pendidikan",
        about_highlight: "\"Saya pelajar jurusan Teknik Komputer dan Jaringan (TKJ) di SMKN 1 Blitar.\"",
        about_desc: "Sebagai siswa yang mendalami bidang Teknik Komputer dan Jaringan, saya memiliki ketertarikan tinggi pada perancangan topologi jaringan, konfigurasi perangkat router dan switch, administrasi server, serta pemecahan masalah perangkat keras maupun lunak. Saya selalu bersemangat untuk terus belajar, mengasah keterampilan teknis melalui praktik langsung maupun kompetisi, dan siap berkontribusi dalam dunia teknologi informasi.",
        info_school_label: "Sekolah",
        info_major_label: "Kompetensi Keahlian",
        info_major_val: "Teknik Komputer & Jaringan (TKJ)",
        cert_badge: "Pencapaian & Kompetensi",
        cert_title: "Sertifikat",
        cert_subtitle: "Dokumentasi sertifikasi uji kompetensi dan partisipasi perlombaan di bidang teknologi.",
        cert_zoom: "Perbesar Sertifikat",
        cert1_tag: "Uji Kompetensi",
        cert1_title: "Sertifikat UTK",
        cert1_desc: "Sertifikat Uji Tingkat Kompetensi (UTK) sebagai bukti penguasaan praktik standar kejuruan Teknik Komputer dan Jaringan.",
        cert2_tag: "Kompetisi",
        cert2_title: "Sertifikat Lomba",
        cert2_desc: "Penghargaan dan partisipasi aktif dalam kompetisi bidang teknologi informasi serta jaringan komputer.",
        skills_badge: "Kemampuan Teknis",
        skills_title: "Keahlian & Kompetensi",
        skills_subtitle: "Fokus bidang keahlian yang saya pelajari dan praktikkan di jurusan Teknik Komputer dan Jaringan.",
        skill_1_title: "Konfigurasi Jaringan & MikroTik",
        skill_1_desc: "Routing, Switching, VLAN, manajemen bandwidth, serta pengaturan firewall dasar.",
        skill_2_title: "Administrasi Server Linux",
        skill_2_desc: "Instalasi dan pengelolaan layanan server seperti DNS, DHCP, Web Server, dan SSH.",
        skill_3_title: "Perakitan & Troubleshooting PC",
        skill_3_desc: "Perakitan perangkat keras komputer, instalasi sistem operasi, dan diagnosis kerusakan.",
        skill_4_title: "Instalasi & Topologi Jaringan",
        skill_4_desc: "Crimping kabel UTP (Straight & Cross), manajemen kabel LAN, dan simulasi Cisco Packet Tracer.",
        skill_5_title: "Dasar Web Development",
        skill_5_desc: "Pembuatan struktur halaman web statis menggunakan HTML5 dan desain responsif CSS.",
        skill_6_title: "Kerja Tim & Dokumentasi",
        skill_6_desc: "Penyusunan laporan teknis jaringan, kolaborasi proyek praktik, dan pemecahan masalah terstruktur.",
        contact_badge: "Mari Terhubung",
        contact_title: "Kontak Pribadi",
        contact_subtitle: "Jangan ragu untuk menghubungi saya melalui email atau menyapa lewat Instagram pribadi saya.",
        contact_send_email: "Kirim Email",
        contact_copy: "Salin",
        contact_visit_ig: "Kunjungi Instagram",
        contact_visit_tiktok: "Kunjungi TikTok",
        footer_rights: "Hak Cipta Dilindungi.",
        footer_school: "Pelajar TKJ • SMKN 1 Blitar",
        toast_copied: "Alamat email berhasil disalin!"
    },
    en: {
        nav_about: "About Me",
        nav_cert: "Certificates",
        nav_skills: "Skills",
        nav_contact: "Contact",
        hero_welcome: "Welcome to My Portfolio",
        hero_subtitle: "A Computer and Network Engineering (TKJ) student passionate about exploring network infrastructure, system administration, and modern IT.",
        hero_cta_contact: "Contact Me",
        hero_cta_cert: "View Certificates",
        about_title: "About Me",
        about_tagline: "Brief Profile & Educational Background",
        about_highlight: "\"I am a Computer and Network Engineering (TKJ) student at SMKN 1 Blitar.\"",
        about_desc: "As a student majoring in Computer and Network Engineering, I have a strong passion for network topology design, router and switch configuration, server administration, as well as hardware and software troubleshooting. I am always eager to keep learning, sharpening my technical skills through hands-on practice and competitions, and contributing to the IT field.",
        info_school_label: "School",
        info_major_label: "Major / Department",
        info_major_val: "Computer & Network Engineering (TKJ)",
        cert_badge: "Achievements & Competency",
        cert_title: "Certificates",
        cert_subtitle: "Documentation of competency test certifications and participation in technology competitions.",
        cert_zoom: "Enlarge Certificate",
        cert1_tag: "Competency Test",
        cert1_title: "UTK Certificate",
        cert1_desc: "Competency Level Test (UTK) certificate validating practical mastery of Computer and Network Engineering standards.",
        cert2_tag: "Competition",
        cert2_title: "Competition Certificate",
        cert2_desc: "Recognition and active participation in information technology and computer networking competitions.",
        skills_badge: "Technical Abilities",
        skills_title: "Skills & Competencies",
        skills_subtitle: "Core areas of expertise I study and practice in Computer and Network Engineering.",
        skill_1_title: "Network & MikroTik Configuration",
        skill_1_desc: "Routing, Switching, VLAN, bandwidth management, and basic firewall setup.",
        skill_2_title: "Linux Server Administration",
        skill_2_desc: "Installation and management of server services such as DNS, DHCP, Web Server, and SSH.",
        skill_3_title: "PC Assembly & Troubleshooting",
        skill_3_desc: "Computer hardware assembly, operating system installation, and fault diagnosis.",
        skill_4_title: "Network Installation & Topology",
        skill_4_desc: "UTP cable crimping (Straight & Cross), LAN cable management, and Cisco Packet Tracer simulation.",
        skill_5_title: "Basic Web Development",
        skill_5_desc: "Building static web page structures using HTML5 and responsive CSS styling.",
        skill_6_title: "Teamwork & Documentation",
        skill_6_desc: "Drafting network technical reports, practical project collaboration, and structured problem-solving.",
        contact_badge: "Let's Connect",
        contact_title: "Personal Contact",
        contact_subtitle: "Feel free to reach out via email or say hello through my personal Instagram.",
        contact_send_email: "Send Email",
        contact_copy: "Copy",
        contact_visit_ig: "Visit Instagram",
        contact_visit_tiktok: "Visit TikTok",
        footer_rights: "All Rights Reserved.",
        footer_school: "TKJ Student • SMKN 1 Blitar",
        toast_copied: "Email address copied to clipboard!"
    }
};

let currentLang = 'id';
let activeModalTitleKey = 'cert1_title';

// Fungsi Mengubah Bahasa
function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    // Update tombol switcher
    const btnId = document.getElementById('btn-id');
    const btnEn = document.getElementById('btn-en');

    if (lang === 'id') {
        btnId.className = "px-3 py-1 rounded-full text-xs font-semibold transition-all bg-pastel-accent text-white shadow-sm";
        btnEn.className = "px-3 py-1 rounded-full text-xs font-semibold transition-all text-pastel-muted hover:text-pastel-dark";
    } else {
        btnEn.className = "px-3 py-1 rounded-full text-xs font-semibold transition-all bg-pastel-accent text-white shadow-sm";
        btnId.className = "px-3 py-1 rounded-full text-xs font-semibold transition-all text-pastel-muted hover:text-pastel-dark";
    }

    // Terapkan teks terjemahan ke semua elemen ber-atribut data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Perbarui judul modal jika sedang terbuka
    const modalTitleEl = document.getElementById('modal-cert-title');
    if (modalTitleEl && translations[lang][activeModalTitleKey]) {
        modalTitleEl.textContent = translations[lang][activeModalTitleKey];
    }
}

// Fungsi Modal Preview Sertifikat
function openCertModal(imgSrc, titleKey) {
    activeModalTitleKey = titleKey;
    const modal = document.getElementById('cert-modal');
    const modalImg = document.getElementById('modal-cert-img');
    const modalTitle = document.getElementById('modal-cert-title');

    modalTitle.textContent = translations[currentLang][titleKey] || "Sertifikat";
    modalImg.src = imgSrc;
    modalImg.onerror = function() {
        this.onerror = null;
        this.src = `https://placehold.co/900x650/E3F0FF/1E3A5F?text=${encodeURIComponent(modalTitle.textContent)}`;
    };

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeCertModal() {
    const modal = document.getElementById('cert-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
}

// Tutup modal dengan tombol Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCertModal();
});

// Fungsi Salin Email dengan execCommand fallback
function copyEmail() {
    const emailText = document.getElementById('email-text').textContent.trim();
    const tempInput = document.createElement('input');
    tempInput.value = emailText;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        showToast(translations[currentLang].toast_copied);
    } catch (err) {
        console.error('Gagal menyalin email:', err);
    }
    document.body.removeChild(tempInput);
}

// Toast Notification Helper
let toastTimeout;
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    toastMsg.textContent = message;

    toast.classList.remove('translate-y-20', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        toast.classList.remove('translate-y-0', 'opacity-100');
    }, 3000);
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Render Lucide Icons
    lucide.createIcons();

    // Set tahun otomatis di footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Animasi Reveal saat Scroll
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
});