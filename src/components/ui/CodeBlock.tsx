import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export type CodeTokenKind =
  | 'plain'
  | 'keyword'
  | 'string'
  | 'fn'
  | 'comment'
  | 'number'
  | 'coral'

export interface CodeToken {
  text: string
  kind?: CodeTokenKind
}

export interface CodeLine {
  tokens: CodeToken[]
  highlight?: 'none' | 'lime' | 'coral'
}

interface CodeBlockProps {
  filename?: string
  lines: CodeLine[]
  copyText?: string
  className?: string
}

const tokenColor: Record<CodeTokenKind, string> = {
  plain: 'text-on-dark',
  keyword: 'text-teal',
  string: 'text-sun',
  fn: 'text-lime',
  comment: 'text-on-dark/55',
  number: 'text-primary',
  coral: 'text-coral',
}

const lineBg: Record<NonNullable<CodeLine['highlight']>, string> = {
  none: '',
  lime: 'bg-primary/15 border-l-4 border-primary',
  coral: 'bg-coral/15 border-l-4 border-coral',
}

export function CodeBlock({
  filename = 'terminal',
  lines,
  copyText,
  className = '',
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (!copyText) return
    try {
      await navigator.clipboard.writeText(copyText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Abaikan jika izin clipboard ditolak
    }
  }

  return (
    <div
      className={`overflow-hidden rounded-lg border-2 border-ink bg-ink text-on-dark shadow-panel ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-forest bg-forest/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full border border-ink bg-coral" />
            <span className="h-3 w-3 rounded-full border border-ink bg-sun" />
            <span className="h-3 w-3 rounded-full border border-ink bg-primary" />
          </div>
          <span className="truncate font-mono text-xs text-on-dark/80">
            {filename}
          </span>
        </div>

        {copyText ? (
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Salin isi kode"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[6px] border border-on-dark/25 bg-ink px-2.5 py-1 font-mono text-xs text-on-dark transition-colors duration-150 hover:border-lime hover:text-lime"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Salin</span>
              </>
            )}
          </button>
        ) : null}
      </div>

      <div className="code-scroll overflow-x-auto py-4">
        <pre className="font-mono text-[13px] leading-[1.65] tabular-nums md:text-sm">
          <code>
            {lines.map((line, lineIndex) => (
              <div
                key={lineIndex}
                className={`flex min-w-max gap-4 px-4 ${lineBg[line.highlight ?? 'none']}`}
              >
                <span
                  className="w-5 shrink-0 select-none text-right text-on-dark/35"
                  aria-hidden="true"
                >
                  {lineIndex + 1}
                </span>
                <span>
                  {line.tokens.map((token, tokenIndex) => (
                    <span
                      key={tokenIndex}
                      className={tokenColor[token.kind ?? 'plain']}
                    >
                      {token.text}
                    </span>
                  ))}
                  {line.tokens.length === 0 ? ' ' : null}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
