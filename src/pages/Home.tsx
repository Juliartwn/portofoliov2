import { About } from '../components/sections/About'
import { Carousel } from '../components/sections/Carousel'
import { Closer } from '../components/sections/Closer'
import { Contact } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Features } from '../components/sections/Features'
import { Footer } from '../components/sections/Footer'
import { Hero } from '../components/sections/Hero'
import { LogoWall } from '../components/sections/LogoWall'
import { Nav } from '../components/sections/Nav'
import { StackWheel } from '../components/sections/StackWheel'

interface HomeProps {
  onNavigateNotFound: () => void
}

export function Home({ onNavigateNotFound }: HomeProps) {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[500] focus:rounded-[10px] focus:border-2 focus:border-ink focus:bg-lime focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-ink"
      >
        Lewati ke konten utama
      </a>
      <Nav />
      <main id="konten-utama">
        <Hero />
        <About />
        <LogoWall />
        <Features />
        {/* <StackWheel /> */}
        <Contact />
        {/* <Experience /> */}
        <Closer />
      </main>
      <Footer onNavigateNotFound={onNavigateNotFound} />
    </div>
  )
}
