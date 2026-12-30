import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { CodeBlock, type CodeLine } from '../components/ui/CodeBlock'
import { MonkeyMascot } from '../components/ui/MonkeyMascot'
import { Tag } from '../components/ui/Tag'

interface NotFoundProps {
  path: string
  onGoHome: () => void
}

export function NotFound({ path, onGoHome }: NotFoundProps) {
  const stackLines: CodeLine[] = [
    {
      tokens: [
        { text: 'NotFoundError: ', kind: 'coral' },
        { text: 'Rute ', kind: 'plain' },
        { text: `'${path}'`, kind: 'string' },
        { text: ' tidak ditemukan', kind: 'plain' },
      ],
      highlight: 'coral',
    },
    {
      tokens: [
        { text: '  at ', kind: 'comment' },
        { text: 'cariHalaman', kind: 'fn' },
        { text: ' (src/App.tsx:24:9)', kind: 'comment' },
      ],
    },
  ]

  return (
    <main className="flex min-h-dvh items-center justify-center bg-canvas px-6 py-16">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col items-start gap-5">
          <div className="flex items-center gap-4">
            <MonkeyMascot
              pose="think"
              className="h-24 w-24 sm:h-28 sm:w-28"
              title="Maskot monyet kebingungan di halaman 404"
            />
            <Tag variant="coral">ERROR 404</Tag>
          </div>

          <h1 className="font-display text-[clamp(3.2rem,9vw,6rem)] leading-[0.94] text-ink uppercase">
            Halaman ini kabur.
          </h1>

          <p className="max-w-[54ch] text-base text-muted">
            Tautan yang kamu buka tidak ada atau sudah dipindahkan. Tenang, tidak ada data yang rusak — mari kembali ke beranda.
          </p>

          <CodeBlock
            filename="stack-trace.log"
            lines={stackLines}
            className="mt-2 w-full"
          />

          <div className="mt-3">
            <Button onClick={onGoHome}>
              <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
              Kembali ke beranda
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
