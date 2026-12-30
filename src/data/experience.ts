import sertificateMagang from '../assets/sertifikat/Sertifikat Magang.png'
import sertificateSololearnCPP from '../assets/sertifikat/Sertifikat Sololearn C++.jpg'
import sertificateSololearnPython from '../assets/sertifikat/Sertifikat Sololearn Phyton.jpg'
import sertificateMySkillUIIntro from '../assets/sertifikat/Sertifikat UI Design Introduction.jpg'
import sertificateMySkillUIElement from '../assets/sertifikat/Sertifikat UI Element.jpg'

export interface InternshipItem {
  role: string
  company: string
  year: string
  duration: string
  location: string
  summary: string
  highlights: readonly string[]
  stack: readonly string[]
}

export interface CertificateItem {
  id: string
  code: string
  category: string
  badgeColor: 'lime' | 'sun' | 'teal' | 'primary'
  title: string
  issuer: string
  year: string
  description: string
  image?: string
}

export const INTERNSHIP: InternshipItem = {
  role: 'Magang Web Developer',
  company: 'CV. Sinar Teknologi Indonesia (SINTEKINDO)', 
  year: '2025',
  duration: '6 bulan',
  location: 'Bali / Indonesia',
  summary:
    'Satu-satunya pengalaman kerja industri saya sejauh ini dengan menjalani magang penuh selama 6 bulan pada tahun 2025. Di sini saya belajar alur kerja tim nyata, kolaborasi revisi, dan menjaga kualitas hasil sebelum diserahkan.',
  highlights: [
    'Berkontribusi dalam pengembangan frontend melalui pengerjaan revisi dan peningkatan antarmuka pada beberapa proyek klien perusahaan.',
    'Berinteraksi langsung dengan klien untuk membahas kebutuhan, menerima masukan, dan menyelaraskan implementasi dari sisi frontend.',
    'Menjadi mentor sekaligus panitia dalam workshop Internet of Things (IoT), dengan membantu peserta memahami dan mengenal teknologi IoT.',

  ],
  stack: ['Web Development', 'UI/UX', 'Git'],
}

export const CERTIFICATES: readonly CertificateItem[] = [
  {
    id: 'cert-1',
    code: 'CERT-01',
    category: 'Magang',
    badgeColor: 'lime',
    title: 'Sertifikat Magang Industri',
    issuer: 'CV. Sinar Teknologi Indonesia (SINTEKINDO)',
    year: '2025',
    image: sertificateMagang,
    description:
      'Sertifikat ini diberikan sebagai pengakuan atas partisipasi dan kontribusi dalam program magang industri di CV. Sinar Teknologi Indonesia (SINTEKINDO).',
  },
  {
    id: 'cert-2',
    code: 'CERT-02',
    category: 'Pemrograman',
    badgeColor: 'primary',
    title: 'Sertifikat Introduction to C++',
    issuer: 'Sololearn',
    image: sertificateSololearnCPP,
    year: '2023',
    description:
      'Sertifikat penyelesaian kursus pengantar bahasa pemrograman C++ di platform Sololearn. Sertifikat ini menunjukkan pemahaman dasar tentang sintaks, struktur, dan konsep pemrograman C++.',
  },
  {
    id: 'cert-3',
    code: 'CERT-03',
    category: 'Pemrograman',
    badgeColor: 'primary',
    title: 'Sertifikat Introduction to Python',
    issuer: 'Sololearn',
    year: '2023',
    image: sertificateSololearnPython,
    description:
      'Sertifikat penyelesaian kursus pengantar bahasa pemrograman Python di platform Sololearn. Sertifikat ini menunjukkan pemahaman dasar tentang sintaks, struktur, dan konsep pemrograman Python.',
  },
  {
    id: 'cert-4',
    code: 'CERT-04',
    category: 'UI/UX Design',
    badgeColor: 'sun',
    title: 'Sertifikat UI Design Introduction',
    issuer: 'MySkill',
    image: sertificateMySkillUIIntro,
    year: '2026',
    description:
      'Sertifikat penyelesaian kursus pengantar desain antarmuka di platform MySkill. Sertifikat ini menunjukkan pemahaman dasar tentang prinsip desain, elemen UI, dan cara membuat antarmuka yang efektif.',
  },
  {
    id: 'cert-5',
    code: 'CERT-05',
    category: 'UI/UX Design',
    badgeColor: 'sun',
    title: 'Sertifikat UI Design Elements',
    issuer: 'MySkill',
    image: sertificateMySkillUIElement,
    year: '2026',
    description:
      'Sertifikat penyelesaian kursus elemen desain antarmuka di platform MySkill. Sertifikat ini menunjukkan pemahaman tentang berbagai elemen UI, termasuk tombol, ikon, tipografi, dan bagaimana menggunakannya secara efektif dalam desain antarmuka.',
  },
] as const
