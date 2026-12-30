import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { SITE } from '../../data/site'
import { WHEEL_SKILLS, type WheelSkill } from '../../data/stack'
import { useReveal } from '../../hooks/useReveal'
import { Button } from '../ui/Button'
import { MonkeyMascot } from '../ui/MonkeyMascot'

const FILL_VAR: Record<WheelSkill['color'], string> = {
  primary: 'var(--color-primary)',
  teal: 'var(--color-teal)',
  lime: 'var(--color-lime)',
  coral: 'var(--color-coral)',
  sun: 'var(--color-sun)',
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

function describeArcSlice(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startDeg: number,
  endDeg: number,
): string {
  const p1 = polarToCartesian(cx, cy, outerR, startDeg)
  const p2 = polarToCartesian(cx, cy, outerR, endDeg)
  const p3 = polarToCartesian(cx, cy, innerR, endDeg)
  const p4 = polarToCartesian(cx, cy, innerR, startDeg)

  return [
    `M ${p1.x} ${p1.y}`,
    `A ${outerR} ${outerR} 0 0 1 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${innerR} ${innerR} 0 0 0 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ')
}

export function StackWheel() {
  const sectionRef = useReveal<HTMLElement>()
  const [selected, setSelected] = useState(0)
  const activeSkill = WHEEL_SKILLS[selected]

  const cx = 300
  const cy = 280
  const outerR = 250
  const innerR = 112
  const sliceSpan = 180 / WHEEL_SKILLS.length

  return (
    <section
      id="stack"
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="section-poster canvas-dot-grid overflow-x-clip border-b-2 border-ink bg-canvas"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <h2
            id="stack-heading"
            className="font-display text-[clamp(2.6rem,6.8vw,5.2rem)] leading-[0.95] tracking-[-0.015em] text-ink uppercase"
          >
            <span className="inline-block -rotate-1">{SITE.stackWheel.headingTop}</span>
            <br />
            <span className="inline-block rotate-1">{SITE.stackWheel.headingBottom}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[54ch] text-base text-muted">
            {SITE.stackWheel.intro}
          </p>
        </div>

        {/* Interactive half-circle wheel around the monkey mascot */}
        <div data-reveal className="mx-auto mt-12 max-w-[660px]">
          <div className="relative">
            <svg
              viewBox="0 0 600 300"
              role="group"
              aria-label="Roda keahlian Web dan UI/UX"
              className="h-auto w-full"
            >
              {WHEEL_SKILLS.map((skill, idx) => {
                const startDeg = 180 + idx * sliceSpan
                const endDeg = startDeg + sliceSpan
                const midDeg = (startDeg + endDeg) / 2
                const labelPos = polarToCartesian(cx, cy, (outerR + innerR) / 2 + 4, midDeg)
                const isSelected = idx === selected

                return (
                  <g
                    key={skill.label}
                    role="button"
                    tabIndex={0}
                    aria-label={`${skill.label}: ${skill.detail}`}
                    onClick={() => setSelected(idx)}
                    onMouseEnter={() => setSelected(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelected(idx)
                      }
                    }}
                    className="cursor-pointer outline-none"
                    style={{
                      transformOrigin: `${cx}px ${cy}px`,
                      transform: isSelected ? 'scale(1.03)' : 'scale(1)',
                      transition: 'transform 180ms ease-out',
                    }}
                  >
                    <path
                      d={describeArcSlice(cx, cy, outerR, innerR, startDeg, endDeg)}
                      fill={FILL_VAR[skill.color]}
                      stroke="var(--color-ink)"
                      strokeWidth="4"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y - 4}
                      textAnchor="middle"
                      fill="var(--color-ink)"
                      className="font-display text-[22px] tracking-wide uppercase"
                    >
                      {skill.short}
                    </text>
                    <text
                      x={labelPos.x}
                      y={labelPos.y + 15}
                      textAnchor="middle"
                      fill="var(--color-ink)"
                      className="font-sans text-[12px] font-bold"
                    >
                      {skill.label}
                    </text>
                  </g>
                )
              })}

              <path
                d={`M ${cx - innerR} ${cy} A ${innerR} ${innerR} 0 0 1 ${cx + innerR} ${cy} Z`}
                fill="var(--color-forest)"
                stroke="var(--color-ink)"
                strokeWidth="4"
              />
            </svg>

            <div className="pointer-events-none absolute right-0 bottom-[6%] left-0 flex justify-center">
              <MonkeyMascot
                pose="proud"
                className="h-16 w-16 sm:h-24 sm:w-24 md:h-28 md:w-28"
                title="Maskot monyet percaya diri di tengah roda keahlian"
              />
            </div>
          </div>

          <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-4 rounded-lg border-2 border-ink bg-paper px-5 py-3 shadow-card">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border-2 border-ink font-display text-sm text-ink"
                style={{ backgroundColor: FILL_VAR[activeSkill.color] }}
              >
                {activeSkill.short}
              </span>
              <div>
                <div className="text-sm font-bold text-ink">{activeSkill.label}</div>
                <div className="text-xs text-muted">{activeSkill.detail}</div>
              </div>
            </div>
            <span className="font-mono text-xs text-muted tabular-nums">
              {selected + 1}/{WHEEL_SKILLS.length}
            </span>
          </div>
        </div>

        <div
          data-reveal
          className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2 md:gap-12"
        >
          <div className="flex flex-col items-start gap-3">
            <h3 className="font-sans text-xl font-bold text-ink">
              {SITE.stackWheel.leftCardTitle}
            </h3>
            <p className="max-w-[42ch] text-sm leading-[1.6] text-muted md:text-base">
              {SITE.stackWheel.leftCardBody}
            </p>
            <Button href="#proyek" variant="alt" size="sm" className="mt-1">
              {SITE.stackWheel.leftCardCta}
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Button>
          </div>

          <div className="flex flex-col items-start gap-3">
            <h3 className="font-sans text-xl font-bold text-ink">
              {SITE.stackWheel.rightCardTitle}
            </h3>
            <p className="max-w-[42ch] text-sm leading-[1.6] text-muted md:text-base">
              {SITE.stackWheel.rightCardBody}
            </p>
            <Button href="#proyek" variant="lime" size="sm" className="mt-1">
              {SITE.stackWheel.rightCardCta}
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
