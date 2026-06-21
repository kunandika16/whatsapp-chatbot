/**
 * Knowledge Base — informasi bisnis desain interior & kontraktor.
 *
 * Cara pakai: tambah/edit objek di array `entries`.
 * Tiap entry punya:
 *   - kategori   : label topik
 *   - keywords   : array kata kunci (akan dicocokkan ke pertanyaan user)
 *   - jawaban    : teks jawaban
 *   - prioritas  : makin tinggi, makin diutamakan (default 1)
 *
 * Lo bisa expand ini sesuai kebutuhan bisnis.
 */

const entries = [
  // ============ LAYANAN ============
  {
    kategori: 'layanan',
    keywords: [
      'layanan', 'jasa', 'Service', 'desain interior', 'desain',
      'renovasi', 'bangun', 'bangunan', 'kontraktor', 'pemborong',
      'kitchen set', 'plafon', 'partisi', 'poles', 'marmer',
      'granit', 'wallpaper', 'cat', 'dinding', 'lantai',
    ],
    prioritas: 3,
    jawaban: `Kami menyediakan berbagai layanan desain interior dan kontraktor bangunan:

🏠 *Desain Interior* — konsep 2D/3D, moodboard, pemilihan material
🔨 *Renovasi Rumah* — partial atau total
🪑 *Furniture Custom* — kitchen set, wardrobe, meja, rak
💡 *Plafon & Partisi* — gypsum, GRC, akustik
🪵 *Lantai* — vinyl, parket, keramik, marmer, granit
🎨 *Wallpaper & Cat Dekoratif*
✨ *Poles Marmer/Granit*

Konsultasi gratis dulu, nanti kita tentukan scope-nya sesuai budget dan kebutuhan.`,
  },

  // ============ PROSES ============
  {
    kategori: 'proses',
    keywords: [
      'proses', 'tahapan', 'cara', 'alur', 'langkah', 'step',
      'gimana', 'bagaimana', 'berapa lama', 'waktu', 'durasi',
      'survey', 'pengukuran',
    ],
    prioritas: 2,
    jawaban: `Tahapan kerja kami:

1️⃣ *Konsultasi & Survey* — tim datang ukur lokasi, dengar konsep lo.
2️⃣ *Desain & RAB* — bikin 2D/3D lengkap estimasi biaya.
3️⃣ *Presentasi & Approval* — lo lihat desain, setuju, revisi kalo perlu.
4️⃣ *Eksekusi* — tim kerja mulai produksi & pemasangan.
5️⃣ *Finishing & Handover* — quality check, serah terima.

Estimasi waktu tergantung scope. Desain 3-7 hari, eksekusi 2-8 minggu.`,
  },

  // ============ HARGA ============
  {
    kategori: 'harga',
    keywords: [
      'harga', 'biaya', 'cost', 'budget', 'dana', 'mahal', 'murah',
      'berapa', 'estimasi', 'per meter', 'm2', 'per m2', 'per ruangan',
      'paket', 'promo', 'diskon',
    ],
    prioritas: 3,
    jawaban: `Estimasi harga (dapat berubah sesuai kondisi lapangan):

📐 *Desain Interior* — mulai Rp50rb/m² (konsep 2D/3D)
🪑 *Kitchen Set* — mulai Rp3,5jt/meter lari (HPL) atau Rp5jt/m (solid)
🔨 *Renovasi Kamar* — mulai Rp8jt/kamar (standar)
🏠 *Renovasi Total* — diskusi dulu, tergantung luas & material
💡 *Plafon Gypsum* — mulai Rp120rb/m²
🪵 *Vinyl Lantai* — mulai Rp120rb/m² (termasuk pasang)
🎨 *Cat Dinding* — mulai Rp25rb/m²

Untuk estimasi akurat, tim kami perlu survey langsung. Gratis!`,
  },

  // ============ MATERIAL ============
  {
    kategori: 'material',
    keywords: [
      'material', 'bahan', 'kualitas', 'bagus', 'rekomendasi',
      'pilih', 'merk', 'merek', 'jati', 'hpl', 'multiplek',
      'granit', 'marmer', 'vinly', 'keramik',
    ],
    prioritas: 1,
    jawaban: `Kami pake material berkualitas dengan garansi:

🪵 *Kayu Olahan* — multiplek 18mm, HPL, finishing melamin (tahan air, anti rayap)
🧱 *Finishing Solid* — kayu jati, mahoni (untuk kitchen set premium)
🪨 *Lantai* — vinyl KW1 (tahan gores), granit 60x60 poles, marmer import
💡 *Plafon* — gypsum Jayaboard, GRC (tahan lembab)
🎨 *Cat* — Dulux / Mowilex (tersedia ribuan warna)

Semua material bergaransi. Lo bisa request sampel sebelum eksekusi.`,
  },

  // ============ PORTOFOLIO ============
  {
    kategori: 'portofolio',
    keywords: [
      'portofolio', 'project', 'hasil', 'contoh', 'referensi',
      'foto', 'gambar', 'sebelum sesudah', 'sebelum', 'sesudah',
      'sample', 'testimoni', 'review',
    ],
    prioritas: 2,
    jawaban: `Kami udah ngerjain berbagai project:

- 🏠 Rumah tinggal (cluster, townhouse, landed)
- 🏢 Kantor & coworking space
- ☕ Kafe & restoran
- 🛍️ Toko retail & showroom
- 🏡 Renovasi total & partial

Untuk lihat portofolio lengkap, bisa minta link Instagram atau gallery kami. Atau lo bisa bilang "kirim portofolio" dan saya kirimkan linknya.`,
  },

  // ============ KONTAK ============
  {
    kategori: 'kontak',
    keywords: [
      'kontak', 'hubungi', 'telepon', 'wa', 'whatsapp',
      'alamat', 'lokasi', 'kantor', 'dimana', 'jam kerja',
      'buka', 'tutup', 'senin', 'sabtu',
    ],
    prioritas: 3,
    jawaban: `📍 *Alamat:* [isi alamat]
🕐 *Jam Kerja:* Senin-Sabtu, 08:00-17:00 WIB
📞 *Telepon/WA:* [isi nomor kontak]
📧 *Email:* [isi email]

Bisa konsultasi gratis dengan chat langsung di sini atau datang ke kantor.`,
  },

  // ============ UMUM / SALAM ============
  {
    kategori: 'salam',
    keywords: [
      'halo', 'hai', 'hi', 'hey', 'selamat pagi', 'selamat siang',
      'selamat sore', 'selamat malam', 'pagi', 'siang', 'sore', 'malam',
      'assalamualaikum', 'permisi',
    ],
    prioritas: 5,
    jawaban: `Halo! 👋 Ada yang bisa kami bantu?

Kami siap konsultasi gratis seputar desain interior dan renovasi bangunan. Coba tanya:

• "Ada layanan apa aja?"
• "Estimasi harga kitchen set?"
• "Berapa lama renovasi kamar?"
• "Kirim portofolio dong"

Atau langsung cerita aja kebutuhan lo, nanti kami bantu arahkan.`,
  },
];

module.exports = { entries };
