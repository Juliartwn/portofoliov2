import { useState } from 'react'
import { Award, Briefcase, ChevronLeft, ChevronRight, FileText, ShieldCheck } from 'lucide-react'
import { CERTIFICATES, INTERNSHIP, type CertificateItem } from '../../data/experience'
import { SITE } from '../../data/site'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { MonkeyMascot } from '../ui/MonkeyMascot'
import { Tag } from '../ui/Tag'

function CertificateCardVisual({
  cert,
  compact = false,
}: {
  cert: CertificateItem
  compact?: boolean
}) {
  if (cert.image) {
    return (
      <img
        src={cert.image}
        alt={`Sertifikat ${cert.title}`}
        className={`w-full rounded-[12px] border-2 border-ink bg-ink object-cover ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9.5]'
        }`}
      />
    )
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-[12px] border-2 border-ink bg-canvas text-ink ${
        compact ? 'aspect-[16/10] p-4' : 'aspect-[16/9.5] p-6 sm:p-8'
      }`}
    >
      {/* Subtle decorative corner stripe */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-20 w-20 translate-x-6 -translate-y-6 rotate-45 border-2 border-ink bg-lime"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex shrink-0 items-center justify-center rounded-full border-2 border-ink bg-sun ${
              compact ? 'h-9 w-9' : 'h-12 w-12'
            }`}
          >
            <ShieldCheck
              className={compact ? 'h-5 w-5 text-ink' : 'h-6 w-6 text-ink'}
              strokeWidth={2}
            />
          </div>
          <div className="text-left">
            <span className="block font-mono text-[11px] font-bold text-muted uppercase">
              {cert.code} · {cert.year}
            </span>
            {!compact ? (
              <span className="block text-xs font-bold text-forest uppercase">
                Sertifikat Penghargaan
              </span>
            ) : null}
          </div>
        </div>
      </div>

      <div className="my-auto text-left">
        <p
          className={`font-display leading-[1.02] tracking-[-0.01em] text-ink uppercase ${
            compact ? 'line-clamp-2 text-lg' : 'text-[clamp(1.6rem,3.6vw,2.6rem)]'
          }`}
        >
          {cert.title}
        </p>
        {!compact ? (
          <p className="mt-2 font-mono text-xs font-bold text-forest sm:text-sm">
            Diterbitkan oleh: {cert.issuer}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between border-t-2 border-ink/15 pt-2.5">
        <span className="font-mono text-[11px] font-bold text-muted">
          {SITE.fullName}
        </span>
        <span className="rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 font-mono text-[10px] font-bold text-ink uppercase">
          {cert.category}
        </span>
      </div>
    </div>
  )
}

export function Experience() {
  const sectionRef = useReveal<HTMLElement>()
  const [certIndex, setCertIndex] = useState(0)

  const total = CERTIFICATES.length
  const activeCert = CERTIFICATES[certIndex]
  const prevIdx = (certIndex - 1 + total) % total
  const nextIdx = (certIndex + 1) % total

  return (
    <section
      id="pengalaman"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="overflow-x-clip border-b-2 border-ink bg-paper"
    >
      {/* Top half: 1x Internship (2025, 6 bulan) + monkey shield mascot */}
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div data-reveal className="flex justify-center lg:col-span-5">
            <MonkeyMascot
              pose="shield"
              className="h-64 w-64 sm:h-72 sm:w-72 lg:h-80 lg:w-80"
              title="Maskot monyet memegang perisai centang hijau"
            />
          </div>

          <div data-reveal className="min-w-0 lg:col-span-7">
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.5rem,5.8vw,4.4rem)] leading-[0.95] tracking-[-0.015em] text-ink uppercase"
            >
              {SITE.experience.headingTop}{' '}
              <span className="inline-block -rotate-1 rounded-[8px] border-2 border-ink bg-lime px-3 py-0.5 text-[0.76em]">
                {SITE.experience.headingBottom}
              </span>
            </h2>

            <p className="mt-5 max-w-[60ch] text-base leading-[1.6] text-muted">
              {SITE.experience.intro}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href="#kontak" variant="alt">
                <FileText className="h-4 w-4" strokeWidth={2.2} />
                {SITE.experience.ctaPrimary}
              </Button>
              <Button href="#kontak" variant="primary">
                {SITE.experience.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>

        {/* Single internship highlight card */}
        <div className="mx-auto mt-12 max-w-4xl">
          <Card data-reveal tone="forest" shadow="panel">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-lime" strokeWidth={2} />
                <span className="font-mono text-xs font-medium text-lime uppercase">
                  Pengalaman Magang
                </span>
              </div>
              <Tag variant="lime">
                {INTERNSHIP.year} · {INTERNSHIP.duration}
              </Tag>
            </div>

            <h3 className="mt-4 font-sans text-2xl font-bold text-on-dark">
              {INTERNSHIP.role}
            </h3>
            <p className="mt-1 font-mono text-sm text-teal">
              {INTERNSHIP.company} · {INTERNSHIP.location}
            </p>

            <p className="mt-4  text-sm leading-[1.65] text-on-dark/85 md:text-[15px]">
              {INTERNSHIP.summary}
            </p>

            <ul className="mt-4 flex flex-col gap-2 text-sm text-on-dark/85">
              {INTERNSHIP.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-on-dark/20 pt-4">
              {INTERNSHIP.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-on-dark/30 bg-ink/50 px-3 py-1 font-mono text-xs text-on-dark"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Certificates Carousel (matching the project Carousel layout) */}
      <div
        id="sertifikat"
        className="scroll-mt-16 overflow-x-clip border-t-2 border-ink bg-canvas py-16 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-muted uppercase">
            <Award className="h-4 w-4 text-ink" strokeWidth={2} />
            <span>{SITE.experience.certsHeading}</span>
          </div>
          <p className="mx-auto mt-2 max-w-[56ch] text-sm text-muted">
            {SITE.experience.certsNote}
          </p>
        </div>

        {/* Giant scrolling background marquee words */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-8 overflow-hidden select-none"
        >
          <div className="flex w-max animate-marquee-slow items-center gap-12">
            {[
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
              ...SITE.experience.certsMarquee,
            ].map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className={`font-display text-[clamp(3rem,8.5vw,7rem)] leading-[0.9] uppercase ${
                  idx % 3 === 1 ? 'text-ink' : 'text-ink/15'
                }`}
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto -mt-4 max-w-[1280px] px-6 md:-mt-8">
          <div className="flex items-center justify-center gap-4 lg:gap-8">
            {/* Left peek card */}
            <button
              type="button"
              onClick={() => setCertIndex(prevIdx)}
              aria-label={`Lihat sertifikat sebelumnya: ${CERTIFICATES[prevIdx].title}`}
              className="hidden w-[220px] shrink-0 -rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
            >
              <CertificateCardVisual cert={CERTIFICATES[prevIdx]} compact />
            </button>

            {/* Prev button */}
            <button
              type="button"
              onClick={() => setCertIndex(prevIdx)}
              aria-label="Sertifikat sebelumnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
            </button>

            {/* Active certificate frame */}
            <div className="w-full max-w-[660px] overflow-hidden rounded-lg border-2 border-ink bg-forest p-2.5 shadow-panel md:p-3">
              <div className="mb-2 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-coral" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
                  <span className="h-2.5 w-2.5 rounded-full border border-ink bg-primary" />
                </div>
                <span className="font-mono text-[11px] text-on-dark/80 tabular-nums">
                  {activeCert.code} · {activeCert.year}
                </span>
              </div>
              <CertificateCardVisual cert={activeCert} />
            </div>

            {/* Next button */}
            <button
              type="button"
              onClick={() => setCertIndex(nextIdx)}
              aria-label="Sertifikat berikutnya"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-paper text-ink shadow-btn-outline transition-[transform,box-shadow] duration-150"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
            </button>

            {/* Right peek card */}
            <button
              type="button"
              onClick={() => setCertIndex(nextIdx)}
              aria-label={`Lihat sertifikat berikutnya: ${CERTIFICATES[nextIdx].title}`}
              className="hidden w-[220px] shrink-0 rotate-3 cursor-pointer overflow-hidden rounded-lg border-2 border-ink bg-forest p-2 opacity-75 shadow-card transition-[transform,opacity] duration-200 hover:opacity-100 lg:block"
            >
              <CertificateCardVisual cert={CERTIFICATES[nextIdx]} compact />
            </button>
          </div>

          {/* Caption + dots */}
          <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Tag variant={activeCert.badgeColor}>{activeCert.category}</Tag>
              <h3 className="font-sans text-lg font-bold text-ink md:text-xl">
                {activeCert.title}
              </h3>
            </div>
            <p className="max-w-[54ch] text-sm text-muted md:text-base">
              {activeCert.description}
            </p>

            <div
              className="mt-2 flex items-center gap-2.5"
              role="tablist"
              aria-label="Pilih slide sertifikat"
            >
              {CERTIFICATES.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === certIndex}
                  aria-label={`Tampilkan ${cert.title}`}
                  onClick={() => setCertIndex(idx)}
                  className={`h-3 cursor-pointer rounded-full border-2 border-ink transition-[width,background-color] duration-200 ${
                    idx === certIndex
                      ? 'w-8 bg-primary'
                      : 'w-3 bg-paper hover:bg-lime'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
