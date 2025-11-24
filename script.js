// --- 1. DATA UNIVERSITAS ---
const universities = [
    {
        id: 'snu',
        name: 'Seoul National University (SNU)',
        reputation: 'Universitas Premier Korea dan Salah Satu yang Terbaik di Asia. Berjuluk "SKY" (S-Korea-Y).',
        shortDesc: 'Dikenal sebagai institusi riset terkemuka Korea dengan standar akademik tertinggi. Terletak di Seoul.',
        fullDesc: 'Seoul National University adalah lambang keunggulan akademik di Korea. Sebagai universitas negeri terdepan, SNU secara konsisten menduduki peringkat tertinggi global. Kampusnya yang luas dan indah di Gwanak-gu menyediakan lingkungan ideal untuk riset dan inovasi lintas disiplin. Institusi ini sangat selektif dan menjadi impian bagi banyak pelajar terbaik.',
        features: [
            'Kekuatan Riset: Dana penelitian terbesar di Korea, memimpin inovasi dalam ilmu pengetahuan dan teknologi.',
            'Koneksi Global: Jaringan alumni yang sangat berpengaruh di pemerintahan, bisnis, dan akademik.',
            'Peluang Beasiswa: Menawarkan beasiswa penuh (GKS, SNU President Fellowship) dan parsial untuk mahasiswa internasional.',
            'Suasana Kampus: Lingkungan yang sangat kompetitif dan intensif, fokus pada pencapaian akademik dan penelitian kelas dunia.'
        ]
    },
    {
        id: 'korea',
        name: 'Korea University (KU)',
        reputation: 'Institusi Swasta Bersejarah dan Salah Satu dari Tiga Besar "SKY".',
        shortDesc: 'Terkenal dengan program studi ilmu sosial, hukum, dan bisnisnya yang kuat. Kampus bergaya gotik yang megah.',
        fullDesc: 'Korea University dikenal memiliki tradisi akademik yang kaya dan semangat patriotisme yang kuat. Terkenal dengan program bisnis, ilmu sosial, dan komunikasi yang sangat dihormati. KU bangga akan lingkungan kampusnya yang aktif dan bersemangat, serta koneksi alumni yang solid. Mereka aktif dalam pertukaran internasional dan menawarkan berbagai program studi yang diajarkan dalam bahasa Inggris.',
        features: [
            'Program Bisnis & Hukum: Fakultas Bisnis (KUBS) dan Fakultas Hukum terkemuka di Asia.',
            'Kehidupan Kampus: Kuat dalam kegiatan mahasiswa, klub olahraga, dan semangat kampus yang berapi-api.',
            'Koneksi Industri: Kemitraan yang erat dengan perusahaan-perusahaan besar Korea (Chaebol).',
            'Fokus Global: Memiliki inisiatif internasionalisasi yang kuat, menarik banyak mahasiswa asing.'
        ]
    },
    {
        id: 'yonsei',
        name: 'Yonsei University (YU)',
        reputation: 'Institusi Swasta Tertua Korea dan Pelengkap Tiga Besar "SKY".',
        shortDesc: 'Universitas Kristen swasta dengan kampus yang indah dan fokus pada kedokteran, teknik, serta ilmu sosial.',
        fullDesc: 'Yonsei University menawarkan pengalaman pendidikan yang seimbang antara akademik, spiritual, dan sosial. Terkenal dengan program kedokteran, teknik, dan humaniora yang sangat baik. Kampus Sinchon di Seoul sangat modern dan pusat kegiatan mahasiswa. Yonsei juga memiliki kampus internasional di Songdo, Incheon, yang menawarkan kurikulum unik dan menjadi rumah bagi banyak program studi tahun pertama untuk mahasiswa internasional.',
        features: [
            'Kampus Internasional: Kampus Songdo yang modern, berfokus pada pendidikan liberal arts dan global.',
            'Kedokteran & Ilmu Hayati: Salah satu rumah sakit universitas dan pusat riset kedokteran terbaik.',
            'Jaringan Alumni: Alumni yang sukses di berbagai bidang, terutama di dunia bisnis dan kedokteran.',
            'Suasana: Lingkungan kampus yang liberal, terbuka, dan sangat internasional.'
        ]
    },
    {
        id: 'kaist',
        name: 'KAIST (Korea Advanced Institute of Science and Technology)',
        reputation: 'Universitas Sains dan Teknik Terbaik Korea. Fokus pada Riset dan Inovasi.',
        shortDesc: 'Pusat riset dan pendidikan STEM terdepan di Daejeon. Dikenal dengan kurikulum yang menantang dan budaya inovatif.',
        fullDesc: 'KAIST adalah universitas penelitian publik yang didedikasikan untuk sains, teknologi, dan rekayasa. Terletak di Daedeok Innopolis, Daejeon (Silicon Valley-nya Korea), KAIST menawarkan lingkungan yang sangat intensif dan berorientasi pada riset. KAIST dikenal tidak memungut biaya kuliah untuk mahasiswa Korea dan memiliki program beasiswa yang sangat kompetitif untuk mahasiswa internasional. Seluruh perkuliahan sering diajarkan dalam bahasa Inggris.',
        features: [
            'Kekuatan Riset STEM: Peringkat teratas global untuk teknik dan ilmu komputer.',
            'Kurikulum Berbasis Riset: Mendorong mahasiswa S1 untuk terlibat langsung dalam proyek penelitian.',
            'Lingkungan Inovatif: Berada di pusat teknologi dan inovasi Korea, dengan banyak startup dan spin-off universitas.',
            'Bahasa Pengantar: Mayoritas kelas diajarkan dalam bahasa Inggris, menjadikannya sangat ramah bagi mahasiswa internasional.'
        ]
    },
    {
        id: 'postech',
        name: 'POSTECH (Pohang University of Science and Technology)',
        reputation: 'Pusat Penelitian Elit di Bidang Sains dan Teknik.',
        shortDesc: 'Institusi swasta bergengsi di Pohang, didirikan oleh POSCO. Sangat fokus pada riset mendalam.',
        fullDesc: 'POSTECH adalah salah satu universitas sains dan teknologi terkemuka, sering disebut sebagai "MIT Korea" bersama KAIST. Universitas ini didirikan oleh perusahaan baja raksasa POSCO, menjamin dana riset yang sangat besar. Dengan rasio fakultas-mahasiswa yang kecil, POSTECH menawarkan pendidikan yang sangat personal dan fokus pada riset tingkat tinggi, terutama di bidang material, nanoteknologi, dan energi. Kampus Pohang yang modern menawarkan suasana belajar yang tenang dan fokus.',
        features: [
            'Hubungan Industri yang Kuat: Didukung oleh POSCO, menawarkan koneksi industri yang tak tertandingi.',
            'Riset Eksklusif: Jumlah mahasiswa yang kecil memungkinkan fokus yang intensif pada penelitian individual dan kelompok.',
            'Fasilitas Kelas Dunia: Memiliki fasilitas riset dan laboratorium tercanggih di Korea.',
            'Suasana Tenang: Lokasi di Pohang menawarkan lingkungan belajar yang lebih tenang dibandingkan kota besar Seoul.'
        ]
    },
    {
        id: 'hanyang',
        name: 'Hanyang University (HYU)',
        reputation: 'Kuat dalam Bidang Teknik, Insinyur, dan Kedokteran.',
        shortDesc: 'Dikenal sebagai "University for Engine of Korea" karena kontribusinya pada industrialisasi. Memiliki kampus di Seoul dan Ansan.',
        fullDesc: 'Hanyang University adalah pemimpin dalam bidang teknik dan teknologi terapan. Reputasi kuatnya berasal dari program teknik yang inovatif dan terhubung erat dengan industri. Kampus Seoul (Erica) fokus pada kerja sama industri-akademik, sering menghasilkan penemuan praktis. Hanyang juga terkenal dengan program bisnis, kedokteran, dan ilmu sosialnya, menjadikannya institusi yang komprehensif.',
        features: [
            'Program Teknik Unggulan: Fakultas Teknik (Engineering) termasuk yang terbaik dan paling berpengaruh.',
            'Koneksi Industri yang Luas: Jaringan alumni yang dominan di sektor industri dan manufaktur.',
            'Program Internasional: Menawarkan berbagai program pertukaran dan beasiswa untuk menarik talenta global.',
            'Inovasi & Entrepreneurship: Mendorong mahasiswa untuk mendirikan startup dan berinovasi.'
        ]
    },
    {
        id: 'khu',
        name: 'Kyung Hee University (KHU)',
        reputation: 'Reputasi Kuat di Bidang Humaniora, Seni, dan Studi Global.',
        shortDesc: 'Memiliki kampus yang indah bergaya Eropa (Neo-Gothic) dan fokus pada "Civilization" dan globalisasi.',
        fullDesc: 'Kyung Hee University dikenal karena fokusnya pada ilmu humaniora, seni, dan studi global, dengan moto yang berorientasi pada penciptaan "peradaban yang lebih baik". Kampusnya yang megah di Seoul dan Suwon memiliki arsitektur yang menawan. KHU juga kuat dalam pengobatan Korea (Oriental Medicine) dan pariwisata. Ini adalah pilihan yang sangat baik bagi mereka yang mencari kombinasi antara keunggulan akademik dan kehidupan kampus yang kaya budaya.',
        features: [
            'Arsitektur Kampus: Dikenal sebagai salah satu kampus terindah di Korea.',
            'Studi Global: Kuat dalam Studi Internasional, Pariwisata, dan Hubungan Masyarakat.',
            'Pengobatan Tradisional: Fakultas Pengobatan Korea yang sangat dihormati.',
            'Fokus Budaya: Memiliki program seni dan musik yang populer serta mendorong inisiatif kemanusiaan global.'
        ]
    },
    {
        id: 'sogang',
        name: 'Sogang University (SU)',
        reputation: 'Kuat di Bidang Ilmu Sosial, Humaniora, dan Bisnis. Didirikan oleh Yesuit.',
        shortDesc: 'Dikenal karena fokusnya pada pendidikan yang ketat dan lingkungan belajar yang intensif. Terletak di jantung Seoul.',
        fullDesc: 'Sogang University, didirikan oleh komunitas Yesuit, dikenal memiliki filosofi pendidikan yang ketat dan berbasis pada pendidikan liberal arts. Meskipun ukurannya lebih kecil dibandingkan universitas besar lainnya, Sogang menonjolkan kualitas pengajaran dan penelitiannya yang tinggi. Sangat populer untuk program komunikasi, bisnis, dan humaniora. Terletak di area Sinchon, pusat kehidupan mahasiswa di Seoul.',
        features: [
            'Pendidikan Ketat: Dikenal dengan kurikulum yang menantang dan standar kelulusan yang tinggi.',
            'Ilmu Sosial & Humaniora: Program unggulan yang menekankan pemikiran kritis dan komunikasi.',
            'Lokasi Strategis: Berada di distrik Sinchon, pusat kegiatan dan hiburan anak muda Seoul.',
            'Rasio Mahasiswa-Dosen: Rasio yang lebih kecil, memungkinkan interaksi yang lebih personal.'
        ]
    },
    {
        id: 'cau',
        name: 'Chung-Ang University (CAU)',
        reputation: 'Unggul di Bidang Seni Pertunjukan, Film, dan Media.',
        shortDesc: 'Universitas swasta terkemuka dengan reputasi kuat di bidang seni, teater, dan komunikasi. Kampus di Seoul dan Anseong.',
        fullDesc: 'Chung-Ang University adalah salah satu institusi tertua di Korea dan dikenal sebagai pusat pelatihan bagi bintang-bintang K-Pop dan pelaku industri media. Fakultas Seni dan Pertunjukannya adalah yang terbaik di Korea, menghasilkan banyak talenta terkenal. CAU juga memiliki program teknik dan bisnis yang solid. Kampus Seoul yang berlokasi strategis menawarkan akses mudah ke pusat budaya dan bisnis kota.',
        features: [
            'Seni dan Media: Fakultas Teater, Film, dan Fotografi terkemuka di Korea.',
            'Koneksi Industri Hiburan: Menghasilkan banyak aktor, sutradara, dan selebriti Korea.',
            'Globalisasi Cepat: Berinvestasi besar-besaran dalam program pertukaran dan studi internasional.',
            'Riset Bidang TIK: Pengembangan cepat dalam ilmu informasi dan teknologi.'
        ]
    },
    {
        id: 'ewha',
        name: 'Ewha Womans University (EWHA)',
        reputation: 'Institusi Pendidikan Tinggi Wanita Tertua dan Paling Bergengsi di Dunia.',
        shortDesc: 'Dikenal dengan keunggulan akademik, lingkungan yang suportif, dan fokus pada kepemimpinan wanita. Terletak di Seoul.',
        fullDesc: 'Ewha Womans University adalah lambang pendidikan tinggi wanita di Korea. Dikenal dengan standar akademik yang ketat di semua fakultas, mulai dari humaniora, ilmu sosial, desain, hingga kedokteran. Ewha telah menghasilkan banyak pemimpin wanita berpengaruh di Korea. Kampusnya yang indah, termasuk Ewha Campus Complex (ECC) bawah tanah yang futuristik, menawarkan suasana yang inspiratif dan berpusat pada pengembangan potensi wanita.',
        features: [
            'Kepemimpinan Wanita: Fokus pada pelatihan pemimpin dan inovator wanita di berbagai bidang.',
            'Desain dan Seni: Fakultas Desain dan Seni Rupa yang sangat dihormati.',
            'Kampus Ikonik: ECC (Ewha Campus Complex) yang merupakan arsitektur modern yang memukau.',
            'Jaringan Alumni Kuat: Alumni wanita yang sangat suportif dan berpengaruh di masyarakat.'
        ]
    }
];

// --- 2. LOGIKA TAMPILAN (RENDER) ---

const universityList = document.getElementById('university-list');
const detailPanel = document.getElementById('detail-panel');
const listSection = document.querySelector('.university-list-section');

// Fungsi untuk menampilkan kartu universitas
function renderUniversityCards() {
    universityList.innerHTML = ''; // Bersihkan konten lama
    universities.forEach(uni => {
        const card = document.createElement('div');
        card.classList.add('university-card');
        card.setAttribute('data-id', uni.id);
        card.onclick = () => showUniversityDetail(uni.id);

        card.innerHTML = `
            <h3>${uni.name}</h3>
            <p><strong>Reputasi:</strong> ${uni.reputation}</p>
            <p>${uni.shortDesc}</p>
        `;
        universityList.appendChild(card);
    });
}

// Fungsi untuk menampilkan detail panel
function showUniversityDetail(id) {
    const uni = universities.find(u => u.id === id);
    if (!uni) return;

    document.getElementById('detail-title').textContent = uni.name;
    document.getElementById('detail-reputation').textContent = uni.reputation;
    document.getElementById('detail-description').textContent = uni.fullDesc;
    
    const featuresList = document.getElementById('detail-features');
    featuresList.innerHTML = '';
    uni.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });

    // Tampilkan panel detail dan sembunyikan daftar
    detailPanel.classList.remove('hidden');
    listSection.classList.add('hidden');
    
    // Scroll ke atas panel detail
    detailPanel.scrollIntoView({ behavior: 'smooth' });
}

// Fungsi untuk menutup detail panel
function closeDetailPanel() {
    detailPanel.classList.add('hidden');
    listSection.classList.remove('hidden');
    
    // Scroll ke atas daftar universitas
    listSection.scrollIntoView({ behavior: 'smooth' });
}

// Panggil fungsi inisialisasi saat dokumen dimuat
document.addEventListener('DOMContentLoaded', renderUniversityCards);


// --- 3. LOGIKA AGENT KONSULTASI ---

const consultationForm = document.getElementById('consultation-form');
const recommendationResult = document.getElementById('recommendation-result');

consultationForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const minat = document.getElementById('minat').value.trim();
    const jenjang = document.getElementById('jenjang').value;
    const beasiswa = document.getElementById('beasiswa').value;
    const lokasi = document.getElementById('lokasi').value.trim();

    // Simulasi logika Agent berdasarkan input
    let recommendation = '';
    let recommendedUni = null;

    if (minat.toLowerCase().includes('teknik') || minat.toLowerCase().includes('komputer') || minat.toLowerCase().includes('it')) {
        if (beasiswa === 'Ya' && jenjang === 'S1') {
            recommendedUni = universities.find(u => u.id === 'kaist');
        } else {
            recommendedUni = universities.find(u => u.id === 'hanyang');
        }
    } else if (minat.toLowerCase().includes('bisnis') || minat.toLowerCase().includes('ekonomi') || minat.toLowerCase().includes('manajemen')) {
         if (lokasi.toLowerCase().includes('seoul')) {
            recommendedUni = universities.find(u => u.id === 'korea');
        } else {
            recommendedUni = universities.find(u => u.id === 'yonsei');
        }
    } else if (minat.toLowerCase().includes('media') || minat.toLowerCase().includes('film') || minat.toLowerCase().includes('seni')) {
        recommendedUni = universities.find(u => u.id === 'cau');
    } else if (minat.toLowerCase().includes('sastra') || minat.toLowerCase().includes('humaniora') || minat.toLowerCase().includes('sosial')) {
        recommendedUni = universities.find(u => u.id === 'sogang');
    } else {
        recommendedUni = universities.find(u => u.id === 'snu'); // Default ke SNU
    }

    // Pembuatan Teks Rekomendasi yang Elegan
    recommendation += `\nDengan senang hati, kami menyajikan rekomendasi terbaik untuk studi Anda di Korea.
    
    \nDetail Preferensi Anda:
    - Minat Jurusan: ${minat}
    - Jenjang Pendidikan: ${jenjang}
    - Kebutuhan Beasiswa: ${beasiswa}
    - Preferensi Lokasi: ${lokasi}
    
    \n***

    \n✨ **Rekomendasi Agent Kami:**

    \nBerdasarkan minat Anda pada bidang **${minat}** dan jenjang **${jenjang}**, kami sangat merekomendasikan:

    \n**${recommendedUni.name}**
    
    \n**Alasan Rekomendasi:**
    - **Kesesuaian Akademik:** ${recommendedUni.name} memiliki reputasi yang tak tertandingi dalam bidang ${minat} di Korea.
    - **Keunggulan:** ${recommendedUni.features[0] || 'Fokus pada keunggulan riset dan inovasi.'}
    - **Fokus Tambahan:** Mengingat preferensi Anda (${beasiswa === 'Ya' ? 'terkait Beasiswa' : 'untuk pembiayaan mandiri'}), ${recommendedUni.name} menawarkan lingkungan yang kompetitif dan peluang besar untuk pengembangan karir.
    
    \nKami sarankan Anda menjelajahi detail lengkap ${recommendedUni.name} pada bagian **Profil Universitas Unggulan** di atas untuk mendapatkan informasi lebih mendalam.

    \nSemoga sukses dalam perjalanan studi Anda!`;

    recommendationResult.textContent = recommendation;
});