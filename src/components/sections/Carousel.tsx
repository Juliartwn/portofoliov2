import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { SITE } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'
import { Tag } from '../ui/Tag'

export function Carousel() {
  const sectionRef = useReveal<HTMLElement>()
  const [activeIndex, setActiveIndex] = useState(0)

  const total = PROJECTS.length
  const activeProject = PROJECTS[activeIndex]
  const prevIndex = (activeIndex - 1 + total) % total
  const nextIndex = (activeIndex + 1) % total

  function handlePrev() {
    setActiveIndex(prevIndex)
  }

  function handleNext() {
    setActiveIndex(nextIndex)
  }

  return (
    <section
      id="karya"
      ref={sectionRef}
      aria-labelledby="carousel-heading"
      className="marquee-wrap relative overflow-x-clip border-b-2 border-ink bg-paper py-16 md:py-24"
    >
      {/* Giant scrolling background words like Sentry's "MOVE ON. CATCH IT. FIX IT." */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden"
      >
        <div className="flex w-max animate-marquee-slow items-center gap-12">
          {[...SITE.carousel.marqueeWords, ...SITE.carousel.marqueeWords, ...SITE.carousel.marqueeWords, ...SITE.carousel.marqueeWords].map(
            (word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={`font-display text-[clamp(3.2rem,9vw,7.5rem)] leading-[0.9] uppercase ${
                  idx % 3 === 1 ? 'text-ink' : 'text-ink/15'
                }`}
              >
                {word}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Screen showcase with side peeks + chunky arrows */}
      <div className="relative mx-auto -mt-4 max-w-[1280px] px-6 md:-mt-8">
        <h2 id="carousel-heading" className="sr-only">
          Galeri Proyek Pribadi
        </h2>

        <div className="flex items-center justify-center gap-4 lg:gap-8">
          {/* Left peek (desktop only) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label={`Lihat proyek sebelumnya: ${PROJECTS[prevIndex].title}`}
            className="hidden w-[220px] shrink-0 -rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
          >
            <img
              src={PROJECTS[prevIndex].image}
              alt={PROJECTS[prevIndex].imageAlt}
              className="aspect-[16/10] w-full rounded-[10px] object-cover"
            />
          </button>

          {/* Left arrow */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Proyek sebelumnya"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-canvas text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
          </button>

          {/* Active featured screen */}
          <div
            data-reveal
            className="w-full max-w-[680px] overflow-hidden rounded-lg border-2 border-ink bg-forest p-2.5 shadow-panel md:p-3"
          >
            <div className="mb-2 flex items-center justify-between px-1.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
                <span className="h-2.5 w-2.5 rounded-full border border-ink bg-primary" />
              </div>
              <span className="font-mono text-[11px] text-on-dark/75">
                {activeProject.category} · {activeProject.year}
              </span>
            </div>
            <img
              src={activeProject.image}
              alt={activeProject.imageAlt}
              className="aspect-[16/9.5] w-full rounded-[12px] border-2 border-ink bg-ink object-cover"
            />
          </div>

          {/* Right arrow */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Proyek berikutnya"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-canvas text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
          </button>

          {/* Right peek (desktop only) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={`Lihat proyek berikutnya: ${PROJECTS[nextIndex].title}`}
            className="hidden w-[220px] shrink-0 rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
          >
            <img
              src={PROJECTS[nextIndex].image}
              alt={PROJECTS[nextIndex].imageAlt}
              className="aspect-[16/10] w-full rounded-[10px] object-cover"
            />
          </button>
        </div>

        {/* Active slide caption */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Tag variant={activeProject.badgeColor}>{activeProject.category}</Tag>
            <h3 className="font-sans text-lg font-bold text-ink md:text-xl">
              {activeProject.title}
            </h3>
          </div>
          <p className="max-w-[54ch] text-sm text-muted md:text-base">
            {activeProject.caption}
          </p>

          {/* Dots */}
          <div className="mt-2 flex items-center gap-2.5" role="tablist" aria-label="Pilih slide proyek">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Tampilkan ${project.title}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-3 cursor-pointer rounded-full border-2 border-ink transition-[width,background-color] duration-200 ${
                  idx === activeIndex
                    ? 'w-8 bg-primary'
                    : 'w-3 bg-canvas hover:bg-lime'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
