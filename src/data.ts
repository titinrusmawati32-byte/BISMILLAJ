import { ExamSubject, Student } from './types';

export const DEMO_STUDENTS: Student[] = [
  { nisn: '1234567890', name: 'Budi Setyawan', schoolClass: 'XII MIPA 3' },
  { nisn: '2468013579', name: 'Siti Aminah', schoolClass: 'XII IPS 1' },
  { nisn: '1357924680', name: 'Farhan Alamsyah', schoolClass: 'XII Bahasa-2' }
];

export const GENERAL_INSTRUCTIONS = [
  {
    title: 'Integritas Akademik & Keamanan',
    text: 'Sistem CBT dilengkapi dengan modul pengawasan browser. Membuka tab baru, meminimalkan browser, atau menyalin teks dapat dicatat sistem sebagai tindakan kecurangan.'
  },
  {
    title: 'Pengaturan Waktu (Countdown Timer)',
    text: 'Waktu ujian berjalan otomatis sejak Anda menekan tombol "Mulai Ujian". Waktu tidak dapat dijeda. Jika waktu habis, jawaban tersimpan otomatis.'
  },
  {
    title: 'Status Jawaban Navigator',
    text: 'Gunakan panel kanan untuk melihat peta soal. Warna HIJAU menandakan soal dijawab, AMBER menandakan ragu-ragu, dan PUTIH menandakan belum dijawab.'
  },
  {
    title: 'Tombol Ragu-Ragu',
    text: 'Jika ragu dengan jawaban Anda, aktifkan opsi "Ragu-Ragu" untuk menandai nomor soal tersebut di navigasi sebelum divalidasi pada akhir sesi.'
  }
];

export const EXAM_SUBJECTS: ExamSubject[] = [
  {
    id: 'literasi-id',
    title: 'Asesmen Literasi & Kebangsaan',
    description: 'Mengukur kecakapan memahami, mengevaluasi, dan menganalisis teks eksposisi, opini, dan naratif dalam konteks bernegara.',
    category: 'ASESSMEN NASIONAL',
    durationMinutes: 15,
    requiredToken: 'LIT2026',
    questions: [
      {
        id: 101,
        number: 1,
        stem: 'Bacalah kutipan opini berikut dengan cermat!\n\nPembangunan teknologi energi terbarukan di Indonesia masih menghadapi jalan terjal. Meskipun potensi menyinari sepanjang tahun mumpuni, ketergantungan pada bahan bakar fosil masih tinggi karena harganya disubsidi. Beberapa investor menyatakan bahwa birokrasi perizinan proyek surya dan angin memakan waktu hingga dua tahun, jauh lebih lama dibanding negosiasi batubara yang cenderung ringkas.\n\nSimpulan manakah yang paling logis dan didukung oleh paragraf di atas?',
        options: [
          { key: 'A', text: 'Teknologi energi terbarukan tidak mungkin berkembang di Indonesia karena tidak memiliki daya saing finansial.' },
          { key: 'B', text: 'Subsidi bahan bakar fosil dan hambatan birokrasi perizinan menghalangi laju investasi energi terbarukan di Indonesia.' },
          { key: 'C', text: 'Pemerintah sengaja memperlambat proyek surya dan angin agar masyarakat tetap memakai batubara.' },
          { key: 'D', text: 'Keterlambatan perizinan energi terbarukan disebabkan oleh kurangnya tenaga ahli lokal yang mumpuni.' },
          { key: 'E', text: 'Investor asing tidak tertarik menaruh modalnya di sektor energi terbarukan karena potensi alam Indonesia sangat fluktuatif.' }
        ],
        correctAnswer: 'B',
        explanation: 'Paragraf tersebut menyebutkan dua kendala utama: ketergantungan batubara akibat subsidi (sektor finansial) dan birokrasi perizinan yang memakan waktu hingga dua tahun (sektor administratif).'
      },
      {
        id: 102,
        number: 2,
        stem: 'Dalam suatu diskusi publik, sebuah panelis berargumen: "Jika literasi digital masyarakat tidak ditingkatkan secara masif, penyebaran berita palsu (hoaks) menjelang pemilihan umum akan merusak stabilitas nasional sebesar 40%."\n\nManakah dari pernyataan berikut yang merupakan asumsi yang tidak tertulis (implisit) dari panelis tersebut?',
        options: [
          { key: 'A', text: 'Meningkatkan literasi digital masyarakat adalah cara mutlak untuk menghentikan seluruh hoaks politik.' },
          { key: 'B', text: 'Pemilihan umum secara historis selalu menghasilkan hoaks politik dalam jumlah besar.' },
          { key: 'C', text: 'Masyarakat berliterasi digital rendah lebih rentan memercayai dan menyebarkan berita yang belum terverifikasi.' },
          { key: 'D', text: 'Kerusakan stabilitas nasional sebesar 40% hanya dapat ditoleransi apabila institusi kepolisian bertindak cepat.' },
          { key: 'E', text: 'Tingkat hoaks berbanding lurus dengan meningkatnya jumlah pengguna internet aktif di daerah pelosok.' }
        ],
        correctAnswer: 'C',
        explanation: 'Premis implisit yang menghubungkan "literasi digital yang rendah" dengan "hoaks merusak stabilitas" adalah bahwa literasi rendah membuat orang mudah tertipu hoaks dan dengan demikian menyebarkannya.'
      },
      {
        id: 103,
        number: 3,
        stem: 'Perhatikan kondisi berikut:\nSemua siswa kelas XII yang mendaftar ke perguruan tinggi negeri wajib memiliki nilai portofolio seni jika memilih program studi seni rupa. Sebagian siswa kelas XII MIPA 3 mendaftar program studi seni rupa.\n\nSimpulan yang benar dari kondisi tersebut adalah...',
        options: [
          { key: 'A', text: 'Sebagian siswa kelas XII MIPA 3 wajib memiliki nilai portofolio seni.' },
          { key: 'B', text: 'Semua siswa kelas XII MIPA 3 wajib memiliki nilai portofolio seni.' },
          { key: 'C', text: 'Sebagian siswa kelas XII yang memiliki portofolio seni berasal dari kelas MIPA 3.' },
          { key: 'D', text: 'Siswa kelas XII MIPA 3 yang tidak memiliki portofolio seni pasti ditolak di seluruh program studi.' },
          { key: 'E', text: 'Semua siswa yang mendaftar program studi seni rupa berasal dari kelas XII MIPA 3.' }
        ],
        correctAnswer: 'A',
        explanation: 'Karena sebagian siswa XII MIPA 3 mendaftar prodi seni rupa, dan aturan mewajibkan semua pendaftar prodi tersebut memiliki portofolio seni, maka sebagian siswa XII MIPA 3 tersebut wajib memiliki portofolio seni.'
      },
      {
        id: 104,
        number: 4,
        stem: 'Teks Argumentatif:\n"Ketahanan pangan nasional tidak melulu berkisar tentang swasembada beras. Keberagaman pangan pokok lokal seperti sagu di Papua, singkong di Jawa Barat, dan jagung di NTT patut diperhitungkan. Kebijakan pangan satu komoditas beras justru memicu kerentanan gizi akibat hilangnya biodiversitas piring konsumsi warga."\n\nInti pesan utama yang diadvokasi oleh penulis di atas adalah...',
        options: [
          { key: 'A', text: 'Pemerintah harus menghentikan impor beras untuk melindungi petani sagu.' },
          { key: 'B', text: 'Masyarakat Jawa Barat harus dipaksa memakan singkong agar tidak bergantung pada komoditas pangan luar.' },
          { key: 'C', text: 'Diversifikasi pangan pokok lokal merupakan elemen vital dalam menjaga ketahanan pangan nasional dan variasi gizi.' },
          { key: 'D', text: 'Konsumsi beras harian merusak sistem metabolisme tubuh manusia Indonesia karena minim gizi.' },
          { key: 'E', text: 'Sagu dan jagung secara nutrisi jauh lebih unggul di segala aspek dibandingkan beras.' }
        ],
        correctAnswer: 'C',
        explanation: 'Penulis memperjuangkan konsep diversifikasi/"keberagaman pangan pokok" sebagai bagian penting dari ketahanan pangan, menentang "kebijakan pangan satu komoditas beras".'
      },
      {
        id: 105,
        number: 5,
        stem: 'Berikut ini adalah petikan konstitusi:\n"Setiap warga negara berhak atas pekerjaan dan penghidupan yang layak bagi kemanusiaan" (Pasal 27 ayat 2 UUD 1945).\n\nManakah program aksi pemerintah berikut yang paling selaras dengan pengamalan pasal di atas secara langsung?',
        options: [
          { key: 'A', text: 'Memberikan bantuan sosial tunai untuk masyarakat terdampak bencana alam.' },
          { key: 'B', text: 'Mengadakan perlombaan olahraga tingkat nasional untuk menunjang prestasi pemuda.' },
          { key: 'C', text: 'Penyediaan program kartu prakerja, pelatihan keterampilan kerja, dan insentif start-up UMKM.' },
          { key: 'D', text: 'Melakukan pengetatan izin tinggal bagi warga asing yang ingin berwisata di Indonesia.' },
          { key: 'E', text: 'Membangun bendungan raksasa di daerah aliran sungai untuk mencegah kekeringan lahan tani.' }
        ],
        correctAnswer: 'C',
        explanation: 'Program kartu prakerja dan pelatihan kerja secara langsung berfokus pada pemenuhan "hak atas pekerjaan" dengan mempersiapkan kapasitas tenaga kerja.'
      },
      {
        id: 106,
        number: 6,
        stem: 'Bacakah kutipan berita berikut:\n"Hutan hujan tropis Kalimantan merupakan salah satu paru-paru dunia terbesar. Sayangnya, laju deforestasi akibat alih fungsi lahan menjadi perkebunan kelapa sawit monokultur terus meningkat. Akibatnya, habitat spesies endemik seperti Orangutan Kalimantan (Pongo pygmaeus) menyusut drastis, meningkatkan konflik satwa-manusia."\n\nManakah efek domino jangka panjang yang paling mengkhawatirkan bagi keanekaragaman hayati berdasarkan bacaan?',
        options: [
          { key: 'A', text: 'Kenaikan harga minyak goreng di pasar dunia.' },
          { key: 'B', text: 'Punahnya Orangutan Kalimantan akibat menyempitnya habitat alami dan hilangnya rantai makanan.' },
          { key: 'C', text: 'Masyarakat sekitar beralih mata pencaharian menjadi petani kelapa sawit.' },
          { key: 'D', text: 'Kalimantan kekurangan pasokan oksigen lokal.' },
          { key: 'E', text: 'Meningkatnya produksi ekspor industri kelapa sawit domestik.' }
        ],
        correctAnswer: 'B',
        explanation: 'Kutipan menjelaskan menyusutnya habitat Orangutan akibat deforestasi. Efek domino jangka panjang bagi keanekaragaman hayati tentu adalah ancaman kepunahan spesies endemik tersebut.'
      },
      {
        id: 107,
        number: 7,
        stem: 'Seorang sosiolog berpendapat: "Meningkatnya jumlah pemukiman kumuh di bantaran sungai berkolerasi dengan derasnya urbanisasi tanpa bekal kompetensi industri di perkotaan."\n\nManakah usulan kebijakan sosial paling preventif untuk memecahkan persoalan ini dari hulu?',
        options: [
          { key: 'A', text: 'Menggusur paksa seluruh rumah di bantaran sungai menggunakan alat berat.' },
          { key: 'B', text: 'Membagikan sembako cuma-cuma di wilayah bantaran sungai satu bulan sekali.' },
          { key: 'C', text: 'Membangun sarana taman bermain anak-anak di dekat bantaran sungai terlarang.' },
          { key: 'D', text: 'Meningkatkan pertumbuhan ekonomi desa serta mendirikan Balai Latihan Kerja (BLK) di daerah asal urbanisasi.' },
          { key: 'E', text: 'Melarang kendaraan plat daerah memasuki jalan-jalan utama ibu kota.' }
        ],
        correctAnswer: 'D',
        explanation: 'Masalah bersumber dari urbanisasi tanpa kompetensi. Solusi "dari hulu" (preventif) adalah menyebarkan keadilan ekonomi di desa disertai edukasi keahlian di tempat asal.'
      },
      {
        id: 108,
        number: 8,
        stem: 'Cermati paragraf berikut:\nBerdasarkan riset kesehatan, mengonsumsi sayuran organik jauh lebih menguntungkan karena bebas dari pestisida sintetis. Namun demikian, harganya yang 50% lebih mahal membuat sayuran jenis ini hanya dikonsumsi oleh kalangan menengah ke atas. Pasar tradisional pun enggan menyediakannya karena risiko layu yang tinggi sebelum terjual.\n\nSimpulan manakah yang logis menggambarkan realitas distribusi sayur organik?',
        options: [
          { key: 'A', text: 'Petani dilarang menanam sayur organik karena merugikan kantong rakyat.' },
          { key: 'B', text: 'Keterbatasan daya beli masyarakat dan risiko penyimpanan pedagang menghambat aksesibilitas massal sayuran organik.' },
          { key: 'C', text: 'Sayuran organik tidak memiliki khasiat kesehatan yang riil bagi warga menengah ke bawah.' },
          { key: 'D', text: 'Pasar tradisional lambat laun akan musnah karena digantikan supermarket organik.' },
          { key: 'E', text: 'Hanya pestisida kimia yang dapat membuat sayuran tahan lama di seluruh tipe pasar.' }
        ],
        correctAnswer: 'B',
        explanation: 'Argumen mencatat sayur organik mahal (daya beli terbatas untuk kaum elit) dan pasar tradisional enggan menjualnya karena risiko busuk/layu sebelum terjual (risiko penyimpanan).'
      },
      {
        id: 109,
        number: 9,
        stem: 'Teks negosiasi antara Ketua RT dan Pemilik Toko Kelontong:\nKetua RT: "Pak, banyak warga mengeluhkan truk pengirim barang toko Bapak yang membongkar muatan di jam kerja pagi, membuat jalanan masuk padat dan bising."\nPemilik Toko: "Saya paham betul ketidaknyamanan itu, Pak RT. Namun pengiriman dilakukan pagi hari agar pasokan susu dan roti segar tidak terlambat datang ke pelanggan."\n\nManakah penawaran win-win solution (jalan keluar yang adil bagi kedua belah pihak) dalam simulasi negosiasi tersebut?',
        options: [
          { key: 'A', text: 'Menutup paksa toko tersebut demi kenyamanan warga sekitar.' },
          { key: 'B', text: 'Mengalihkan jadwal bongkar muat menjadi jam 05.00 - 06.30 WIB (sebelum jam sibuk sekolah dan kerja).' },
          { key: 'C', text: 'Mewajibkan warga berpergian menggunakan jalan memutar lain yang lebih jauh.' },
          { key: 'D', text: 'Terus melanjutkan aktivitas bongkar muat pagi karena laba toko adalah hak mutlak pemilik.' },
          { key: 'E', text: 'Melaporkan pemilik toko langsung ke satuan ketertiban daerah (Satpol PP) tanpa diskusi lebih lanjut.' }
        ],
        correctAnswer: 'B',
        explanation: 'Menggeser jam bongkar ke sebelum jam sibuk warga (05.00 - 06.30) adalah solusi win-win karena barang segar tetap tiba pagi hari, dan kemacetan jalan kerja pagi terhindari.'
      },
      {
        id: 110,
        number: 10,
        stem: 'Sikap toleransi tinggi sangat krusial dalam masyarakat majemuk Indonesia. Di sebuah sekolah menengah, terdapat kebijakan bahwa setiap pagi semua murid berdiri menyanyikan lagu kebangsaan secara saksama, lalu berdoa menurut agama dan keyakinan masing-masing secara khusyuk.\n\nTindakan di atas merepresentasikan keharmonisan antara nilai...',
        options: [
          { key: 'A', text: 'Kesenian daerah dan etos kerja profesional.' },
          { key: 'B', text: 'Nasionalisme bernegara (persatuan) dan hak kebebasan beragama (religiusitas).' },
          { key: 'C', text: 'Pariwisata global dan perlindungan budaya adat nusantara.' },
          { key: 'D', text: 'Sains modern dan mitologi lokal daerah.' },
          { key: 'E', text: 'Industrialisasi kota dan kelestarian ekologi alam sekitar.' }
        ],
        correctAnswer: 'B',
        explanation: 'Menyanyikan lagu kebangsaan merepresentasikan semangat nasionalisme warga, sedangkan berdoa menurut keyakinan masing-masing mencerminkan hak kebebasan beragama yang dijamin konstitusi.'
      }
    ]
  },
  {
    id: 'matematika-id',
    title: 'Penalaran Kuantitatif & Matematika',
    description: 'Menguji kemampuan analisis matematis, pemecahan masalah numerik, serta pemahaman aljabar dasar, himpunan, persen, dan aritmatika.',
    category: 'UTBK - SNBT',
    durationMinutes: 20,
    requiredToken: 'MTK2026',
    questions: [
      {
        id: 201,
        number: 1,
        stem: 'Sebuah pabrik pakaian memproduksi baju dalam dua gelombang. Di gelombang pertama, mereka sukses menyelesaikan 400 potong pakaian dengan tingkat cacat produk sebesar 3%. Pada gelombang kedua, mereka memproduksi 600 potong pakaian dengan tingkat cacat 2%.\n\nBerapakah persentase rata-rata kecacatan dari total seluruh pakaian yang diproduksi pabrik tersebut?',
        options: [
          { key: 'A', text: '2.2% ' },
          { key: 'B', text: '2.4%' },
          { key: 'C', text: '2.5%' },
          { key: 'D', text: '2.6%' },
          { key: 'E', text: '2.8%' }
        ],
        correctAnswer: 'B',
        explanation: 'Cacat gelombang 1 = 3% x 400 = 12 baju. Cacat gelombang 2 = 2% x 600 = 12 baju. Total baju cacat = 24 baju. Total produksi = 400 + 600 = 1000 baju. Persentase cacat gabungan = (24 / 1000) * 100% = 2.4%.'
      },
      {
        id: 202,
        number: 2,
        stem: 'Jika fungsi f didefinisikan sebagai f(x) = (3x + 5) / (2x - 4) untuk x ≠ 2.\n\nMaka tentukan nilai dari fungsi invers f^(-1)(4) !',
        options: [
          { key: 'A', text: 'x = 3.8' },
          { key: 'B', text: 'x = 4.2' },
          { key: 'C', text: 'x = 4.0' },
          { key: 'D', text: 'x = 4.5' },
          { key: 'E', text: 'x = 3.6' }
        ],
        correctAnswer: 'B',
        explanation: 'Gunakan properti f(y) = 4, maka (3y+5)/(2y-4) = 4 => 3y+5 = 4(2y-4) => 3y+5 = 8y-16 => 5y = 21 => y = 21/5 = 4.2.'
      },
      {
        id: 203,
        number: 3,
        stem: 'Rata-rata berat badan dari sebuah kelompok yang beranggotakan 9 orang adalah 62 kg. Jika ditambahkan satu orang anggota baru bernama Ari, rata-rata berat badannya bergeser naik menjadi 63.5 kg.\n\nBerapakah berat badan Ari yang sebenarnya?',
        options: [
          { key: 'A', text: '73 kg' },
          { key: 'B', text: '75 kg' },
          { key: 'C', text: '77 kg' },
          { key: 'D', text: '79 kg' },
          { key: 'E', text: '81 kg' }
        ],
        correctAnswer: 'C',
        explanation: 'Total berat 9 orang awal = 9 * 62 = 558 kg. Total berat 10 orang baru setelah Ari masuk = 10 * 63.5 = 635 kg. Berat Ari = 635 - 558 = 77 kg.'
      },
      {
        id: 204,
        number: 4,
        stem: 'Sebuah koperasi sekolah membeli 3 lusin buku tulis dengan total harga Rp 108.000,00. Jika koperasi menghendaki persentase keuntungan bersih sebesar 25% dari penjualan buku tulis tersebut,\n\nMaka berapakah harga jual yang harus dibanderol untuk tiap satu unit buku tulis?',
        options: [
          { key: 'A', text: 'Rp 3.500,00' },
          { key: 'B', text: 'Rp 3.750,00' },
          { key: 'C', text: 'Rp 4.000,00' },
          { key: 'D', text: 'Rp 4.250,00' },
          { key: 'E', text: 'Rp 4.500,00' }
        ],
        correctAnswer: 'B',
        explanation: '1 lusin = 12 unit, maka 3 lusin = 36 unit. Harga beli per buku = Rp 108.000 / 36 = Rp 3.000,00. Keuntungan 25% dari harga beli = 25% x Rp 3.000 = Rp 750,00. Harga jual per buku = Rp 3.000 + Rp 750 = Rp 3.750,00.'
      },
      {
        id: 205,
        number: 5,
        stem: 'Di sebuah kelas, 24 siswa gemar berenang, 18 siswa gemar bermain basket, 8 siswa gemar kedua-duanya, dan ada 4 siswa yang tidak gemar berenang maupun basket.\n\nBerapakah total seluruh jumlah siswa yang berada di kelas tersebut?',
        options: [
          { key: 'A', text: '34 siswa' },
          { key: 'B', text: '36 siswa' },
          { key: 'C', text: '38 siswa' },
          { key: 'D', text: '40 siswa' },
          { key: 'E', text: '42 siswa' }
        ],
        correctAnswer: 'C',
        explanation: 'Jumlah Siswa = (Hanya Berenang) + (Hanya Basket) + (Gemar Keduanya) + (Tidak Gemar Keduanya). Hanya Berenang = 24 - 8 = 16. Hanya Basket = 18 - 8 = 10. Gemar Keduanya = 8. Tidak Gemar = 4. Total = 16 + 10 + 8 + 4 = 38 siswa.'
      },
      {
        id: 206,
        number: 6,
        stem: 'Perhatikan barisan geometri berikut:\n3, 6, 12, 24, 48, ...\n\nMaka suku ke-8 (U8) dari pola barisan tersebut mempunyai nilai...',
        options: [
          { key: 'A', text: 'U8 = 192' },
          { key: 'B', text: 'U8 = 384' },
          { key: 'C', text: 'U8 = 512' },
          { key: 'D', text: 'U8 = 768' },
          { key: 'E', text: 'U8 = 1024' }
        ],
        correctAnswer: 'B',
        explanation: 'Suku pertama a = 3, rasio r = 2. Rumus Un = a * r^(n-1). U8 = 3 * 2^(8-1) = 3 * 2^7 = 3 * 128 = 384.'
      },
      {
        id: 207,
        number: 7,
        stem: 'Sebuah wadah berbentuk tabung beralaskan lingkaran memiliki diameter 14 cm dan tinggi penampang 10 cm. Wadah tersebut diisi air sampai penuh.\n\nBerapakah volume air maksimal yang mengisi wadah tersebut? (Gunakan korelasi nilai π ≈ 22/7)',
        options: [
          { key: 'A', text: '1.450 cm³' },
          { key: 'B', text: '1.540 cm³' },
          { key: 'C', text: '1.600 cm³' },
          { key: 'D', text: '1.720 cm³' },
          { key: 'E', text: '1.480 cm³' }
        ],
        correctAnswer: 'B',
        explanation: 'Diameter 14 cm maka jari-jari r = 7 cm. Volume tabung = π * r² * t = (22/7) * 7 * 7 * 10 = 22 * 7 * 10 = 1540 cm³.'
      },
      {
        id: 208,
        number: 8,
        stem: 'Sepasang dadu bermata enam dilempar bersamaan sebanyak satu kali.\n\nTentukan peluang kejadian munculnya mata dadu yang berjumlah 9 atau berjumlah 11!',
        options: [
          { key: 'A', text: '1/6' },
          { key: 'B', text: '1/9' },
          { key: 'C', text: '5/36' },
          { key: 'D', text: '1/12' },
          { key: 'E', text: '1/3' }
        ],
        correctAnswer: 'A',
        explanation: 'Pasangan jumlah 9 = (3,6), (4,5), (5,4), (6,3) [4 titik sampel]. Pasangan jumlah 11 = (5,6), (6,5) [2 titik sampel]. Total titik sampel diinginkan = 6. Total semesta dadu = 36. Peluang = 6 / 36 = 1/6.'
      }
    ]
  },
  {
    id: 'english-id',
    title: 'English Literacy & Reading Comprehension',
    description: 'Deals with understanding contextual structures, making logical inferences, identifying core arguments, and vocabulary analysis.',
    category: 'ENGLISH PRO_TEST',
    durationMinutes: 12,
    requiredToken: 'ENG2026',
    questions: [
      {
        id: 301,
        number: 1,
        stem: 'Read the following passage carefully:\n\nArtificial Intelligence (AI) is redefining how humans approach diagnostics in scientific and medical settings. Machine learning models can process complex MRI scans in mere seconds, highlighting discrepancies that are practically invisible to the human eye. While critics argue that algorithms lack bedside manners and intuitive thinking, advocates emphasize that AI is never intended to replace physicians. Instead, it serves as an ultra-precise assistant, reducing physician burnout by streamlining diagnostics.\n\nWhich of the following elements represents the author’s primary line of reasoning in the text?',
        options: [
          { key: 'A', text: 'AI should completely take over surgical procedures to avoid medical human errors.' },
          { key: 'B', text: 'Advocates exaggerate the potential of AI tools, which are mostly unreliable in medical work.' },
          { key: 'C', text: 'AI acts as a complementary, highly precise supportive instrument rather than a substitution for human doctors.' },
          { key: 'D', text: 'Healthcare budgets will drastically diminish once AI algorithms are natively run in clinics.' },
          { key: 'E', text: 'Critics believe that the lack of intuitive thinking in algorithms has rendered artificial tools dangerous and useless.' }
        ],
        correctAnswer: 'C',
        explanation: 'The passage directly states "AI is never intended to replace physicians. Instead, it serves as an ultra-precise assistant...". This matches Option C exactly.'
      },
      {
        id: 302,
        number: 2,
        stem: 'Based on the passage above, the term "burnout" can be best replaced by which of the following synonyms in the context of physician labor?',
        options: [
          { key: 'A', text: 'Ignorance' },
          { key: 'B', text: 'Exhaustion' },
          { key: 'C', text: 'Retirement' },
          { key: 'D', text: 'Competition' },
          { key: 'E', text: 'Commitment' }
        ],
        correctAnswer: 'B',
        explanation: '"Burnout" refers to mental and physical fatigue or severe exhaustion due to prolonged occupational stress.'
      },
      {
        id: 303,
        number: 3,
        stem: 'Select the sentence that is grammatically correct and appropriate in formal academic writing.',
        options: [
          { key: 'A', text: 'Neither the principal nor the teachers is agreeing to reschedule the evaluation.' },
          { key: 'B', text: 'Both the students or their supervisors has registered for the state-wide database.' },
          { key: 'C', text: 'The expansion of renewable resource programs depends heavily on the upcoming budget.' },
          { key: 'D', text: 'A group of computer-based test engineers are going to review the integrity logs.' },
          { key: 'E', text: 'Every applicant must submit their essay before they forgets the main prompt.' }
        ],
        correctAnswer: 'C',
        explanation: 'In C, "expansion" is a singular subject that takes the singular verb "depends", which is grammatically perfect. A, B, D, E contain agreement errors (for example, neither/nor follows proximity, so "teachers are"; "Both... and" not "or"; "A group" is singular, so "is going"; "Every applicant... before he/she forgets" or pluralizing).'
      }
    ]
  }
];
