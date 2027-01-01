import previewGreenGarden from '../assets/Project/GreenGarden/GreenGarden_1.png'
import previewEasyKost from '../assets/Project/EasyKost/EasyKost.png'
import previewStudeeApp from '../assets/Project/StudeeApp/StudeeApp.png'
import previewSvaranusa from '../assets/Project/SvaraNusa/SvaraNusa.png'
import previewCorly from '../assets/Project/Corly/Corly.png'

export type ProjectCategory = 'Website' | 'UI/UX Design' | 'Aplikasi'

export interface ProjectItem {
  id: string
  category: ProjectCategory
  badgeColor: 'lime' | 'sun' | 'teal'
  year: string
  title: string
  caption: string
  description: string
  tools: readonly string[]
  image: string
  imageAlt: string
  ctaLabel: string
  ctaUrl: string
  secondaryLabel?: string
  secondaryUrl?: string
  tiltClass: string
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: 'web-greengarden',
    category: 'Website',
    badgeColor: 'lime',
    year: '2024',
    title: 'GreenGarden',
    caption: 'Aplikasi berbasis web yang memberikan rekomendasi jenis tanaman yang cocok ditanam berdasarkan suhu di lokasi tertentu.',
    description:
      'GreenGarden merupakan aplikasi berbasis web yang dirancang untuk memberikan rekomendasi jenis tanaman yang cocok ditanam berdasarkan suhu di lokasi tertentu yang ditentukan oleh pengguna.',
    tools: ['Laravel', 'PHP', 'Tailwind CSS'],
    image: previewGreenGarden,
    imageAlt: 'Tampilan web greengarden',
    ctaLabel: 'Github',
    ctaUrl: 'https://github.com/Juliartwn/greengarden.git',
    tiltClass: '-rotate-1',
  },
  {
    id: 'uiux-easykost',
    category: 'UI/UX Design',
    badgeColor: 'sun',
    year: '2024',
    title: 'EasyKost',
    caption: 'EasyKost adalah aplikasi UI/UX yang memudahkan pencarian tempat kos di wilayah Singaraja, Bali.',
    description:
      'Easy Kost adalah sebuah aplikasi antarmuka pengguna (User Interface/UI) yang dirancang untuk memudahkan pencarian tempat kos di wilayah Singaraja, Bali. ',
    tools: ['Figma', 'UI/UX Design', 'Prototyping'],
    image: previewEasyKost,
    imageAlt: 'Tampilan ui easykost',
    ctaLabel: 'Buka proyek',
    ctaUrl: 'https://www.figma.com/proto/nAKdmBLKfu4atM7ziQEFcD/Kommas?node-id=71-2209&starting-point-node-id=71%3A2209&t=2T85467YlEOPBbib-1',
    tiltClass: 'rotate-1',
  },
  {
    id: 'uiux-studeeapp',
    category: 'UI/UX Design',
    badgeColor: 'sun',
    year: '2025',
    title: 'StudeeApp',
    caption: 'StudeeApp adalah aplikasi UI/UX yang dirancang sebagai platform pembelajaran desain grafis secara digital.',
    description:
      'StudeeApp adalah sebuah aplikasi antarmuka pengguna (User Interface/UI) yang dirancang sebagai platform pembelajaran desain grafis secara digital.',
    tools: ['Figma', 'UI/UX Design', 'Design System'],
    image: previewStudeeApp,
    imageAlt: 'Tampilan ui studeeapp',
    ctaLabel: 'Buka proyek',
    ctaUrl: 'https://www.figma.com/proto/rdfrubgN63Ps0qGPDd6DIz/UI-Studee-App?node-id=3-2328&starting-point-node-id=3%3A2328&t=s4g0ji7wkXNMh5Ln-1',
    tiltClass: '-rotate-1',
  },
  {
    id: 'uiux-svaranusa',
    category: 'UI/UX Design',
    badgeColor: 'sun',
    year: '2025',
    title: 'Svaranusa',
    caption: 'Svaranusa adalah aplikasi UI/UX yang dirancang untuk memberikan pengalaman mendengarkan lagu-lagu daerah dari seluruh nusantara.',
    description:
      'SvaraNusa adalah sebuah aplikasi antarmuka pengguna (User Interface/UI) yang dirancang untuk memberikan pengalaman mendengarkan lagu-lagu daerah dari seluruh nusantara. ',
    tools: ['Figma', 'UI/UX Design', 'Design System'],
    image: previewSvaranusa,
    imageAlt: 'Tampilan ui svaranusa',
    ctaLabel: 'Buka proyek',
    ctaUrl: '',
    tiltClass: '-rotate-1',
  },
  {
    id: 'apk-corly',
    category: 'Aplikasi',
    badgeColor: 'teal',
    year: '2026',
    title: 'Corly',
    caption: 'Corly adalah aplikasi AI berbasis Android yang dirancang untuk mendeteksi terumbu karang yang terinfeksi penyakit coral bleaching.',
    description:
      'Corly adalah aplikasi AI berbasis Android yang dirancang untuk mendeteksi terumbu karang yang terinfeksi penyakit coral bleaching. Aplikasi ini menggunakan teknologi AI untuk menganalisis gambar terumbu karang dan memberikan informasi tentang kondisi kesehatan terumbu tersebut.',
    tools: ['Python', 'TensorFlow', 'Flutter',],
    image: previewCorly,
    imageAlt: 'Tampilan aplikasi corly',
    ctaLabel: 'Github',
    ctaUrl: 'https://github.com/Juliartwn/corly-fluter.git',
    tiltClass: '-rotate-1',
  },
] as const
