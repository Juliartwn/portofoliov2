export interface NavItem {
  label: string
  href: string
  id: string
}

export const SITE = {
  brand: 'JULLTWN',
  fullName: 'Juli Artawan',
  statusShort: 'Web Developer & UI/UX Designer · Bali',
  email: 'juliartawan630@gmail.com', 
  githubUrl: 'https://github.com/Juliartwn',
  nav: [
    { label: 'Karya', href: '#karya', id: 'karya' },
    { label: 'Tentang', href: '#tentang', id: 'tentang' },
    { label: 'Proyek', href: '#proyek', id: 'proyek' },
    { label: 'Pengalaman', href: '#pengalaman', id: 'pengalaman' },
    { label: 'Sertifikat', href: '#sertifikat', id: 'sertifikat' },
    { label: 'Kontak', href: '#kontak', id: 'kontak' },
  ] satisfies readonly NavItem[],
  hero: {
    accessibleHeading: 'Julltwn — Mengubah ide menjadi pengalaman digital yang menarik',
    imageAlt:
      'Ilustrasi Julltwn menampilkan Juli Artawan duduk di atas keyboard mekanikal hijau bersama maskot monyet berkacamata hitam dan headphone hijau',
    primaryCta: 'Lihat karya',
    secondaryCta: 'Sapa dulu',
  },
  logoWall: {
    eyebrow: 'Bagian saat kita pamer tools',
    heading: 'TOOLS YANG SAYA PAKAI',
    note: 'Murni tools yang menemani proyek pribadi website, desain UI/UX, dan pengalaman magang saya.',
  },
  carousel: {
    marqueeWords: ['BIKIN.', 'TANGKAP.', 'PERBAIKI.'],
  },
  features: {
    headingTop: 'SEMUA PROYEK',
    headingSub: 'DALAM SATU TEMPAT',
    headingBig: 'MURNI EKSPERIMEN',
    intro:
      'Semua yang tampil di sini saya bangun sendiri dari nol — mulai dari riset UI/UX, merancang sistem komponen, sampai ngoding website yang responsif.',
  },
  stackWheel: {
    headingTop: 'APA PUN YANG MAU',
    headingBottom: 'DIBANGUN',
    intro:
      'Dari sketsa wireframe sampai komponen React yang siap rilis. Kombinasi web development dan kepekaan desain UI/UX.',
    leftCardTitle: 'Web Development',
    leftCardBody:
      'Membangun antarmuka cepat dengan React, TypeScript, dan Tailwind CSS yang rapi di desktop maupun mobile.',
    leftCardCta: 'Lihat proyek web',
    rightCardTitle: 'UI/UX Design',
    rightCardBody:
      'Merancang alur pengguna, wireframe, dan desain antarmuka bersih yang enak dibaca dan mudah dikembangkan.',
    rightCardCta: 'Lihat desain UI/UX',
  },
  contact: {
    headingTop: 'Yuk,',
    headingBottom: 'Hubungi Saya',
    intro:
      'Lagi cari developer, kolaborator proyek, atau teman diskusi UI/UX? Jalankan perintah ini di terminal — atau kirim pesan langsung lewat tombol di bawah.',
    snippetCmd: 'npm install @julltwn/rekrut --save',
    snippetCode: `import { sapa } from 'julltwn'

await sapa({
  nama: 'Tim Kamu',
  email: 'juliartawan630@gmail.com',
  posisi: 'Web Developer / UI-UX',
  lokasi: 'Bali',
  tersedia: true,
})`,
    ctaPrimary: 'Kirim email',
    ctaSecondary: 'Salin email',
  },
  experience: {
    headingTop: 'SATU MAGANG,',
    headingBottom: 'BANYAK PENGALAMAN',
    intro:
      'Pengalaman kerja industri saya dimulai dari satu kali magang penuh selama 6 bulan pada tahun 2025. Di sana saya belajar alur kerja tim, kolaborasi revisi, dan menjaga kualitas kode maupun desain sebelum diserahkan.',
    ctaPrimary: 'Unduh CV (TODO)',
    ctaSecondary: 'Hubungi saya',
    certsMarquee: ['SERTIFIKAT.', 'PELATIHAN.', 'BUKTI.'],
    certsHeading: 'SERTIFIKAT & PENCAPAIAN',
    certsNote:
      'Geser carousel untuk melihat daftar sertifikat. Semua sertifikat ini saya dapatkan dari pelatihan online maupun offline, baik gratis maupun berbayar.',
  },
  closer: {
    giantText: 'REKRUT SAYA',
    bannerText: 'Web Developer & UI/UX Designer · Terbuka untuk kolaborasi',
    primaryCta: 'Hubungi saya',
    secondaryCta: 'Lihat karya',
  },
  footer: {
    copyright: '© 2026 Juli Artawan — Dibangun dengan React, Tailwind CSS, dan Anime.js.',
    columns: [
      {
        title: 'Navigasi',
        links: [
          { label: 'Beranda', href: '#beranda' },
          { label: 'Tentang Saya', href: '#tentang' },
          { label: 'Proyek', href: '#proyek' },
          { label: 'Pengalaman', href: '#pengalaman' },
          { label: 'Sertifikat', href: '#sertifikat' },
          { label: 'Kontak', href: '#kontak' },
        ],
      },
      {
        title: 'Profil',
        links: [
          { label: 'Pengalaman', href: '#pengalaman' },
          { label: 'Sertifikat', href: '#sertifikat' },
          { label: 'Kontak', href: '#kontak' },
        ],
      },
      {
        title: 'Kategori',
        links: [
          { label: 'Website Pribadi', href: '#proyek' },
          { label: 'UI/UX Design', href: '#proyek' },
          { label: 'Aplikasi', href: '#proyek' },
        ],
      },
      {
        title: 'Tautan',
        links: [
          { label: 'GitHub', href: 'https://github.com/Juliartwn', external: true },
          { label: 'Email', href: 'mailto:juliartawan630@gmail.com', external: false },
        ],
      },
    ],
  },
} as const
