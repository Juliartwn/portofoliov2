// TODO: Sesuaikan daftar tools/stack sesuai teknologi & tools desain yang kamu gunakan.

export interface LogoWallItem {
  name: string
  category: 'dev' | 'design' | 'workflow'
}

export const LOGO_ROW_TOP: readonly LogoWallItem[] = [
  { name: 'React', category: 'dev' },
  { name: 'TypeScript', category: 'dev' },
  { name: 'Tailwind CSS', category: 'dev' },
  { name: 'Vite', category: 'dev' },
  { name: 'JavaScript', category: 'dev' },
  { name: 'HTML5', category: 'dev' },
  { name: 'CSS3', category: 'dev' },
  { name: 'Node.js', category: 'dev' },
] as const

export const LOGO_ROW_BOTTOM: readonly LogoWallItem[] = [
  { name: 'Figma', category: 'design' },
  { name: 'UI/UX Design', category: 'design' },
  { name: 'Wireframing', category: 'design' },
  { name: 'Design System', category: 'design' },
  { name: 'Git', category: 'workflow' },
  { name: 'GitHub', category: 'workflow' },
  { name: 'VS Code', category: 'workflow' },
  { name: 'Anime.js', category: 'dev' },
] as const

export interface WheelSkill {
  label: string
  short: string
  color: 'coral' | 'teal' | 'lime' | 'primary' | 'sun'
  detail: string
}

export const WHEEL_SKILLS: readonly WheelSkill[] = [
  {
    label: 'React',
    short: 'RC',
    color: 'primary',
    detail: 'Komponen modular & state modern',
  },
  {
    label: 'TypeScript',
    short: 'TS',
    color: 'teal',
    detail: 'Tipe aman & mudah dirawat',
  },
  {
    label: 'Tailwind',
    short: 'TW',
    color: 'lime',
    detail: 'Desain token & layout responsif',
  },
  {
    label: 'Figma',
    short: 'FG',
    color: 'coral',
    detail: 'Wireframe, prototipe & UI kit',
  },
  {
    label: 'UI/UX',
    short: 'UX',
    color: 'sun',
    detail: 'Alur pengguna jelas & aksesibel',
  },
] as const
