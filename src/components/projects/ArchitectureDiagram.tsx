import { ArrowDown, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface ArchitectureLayer {
  name: string
  responsibility: string
  stack: string[]
}

export function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <div
      aria-label="System architecture flow"
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
    >
      <p className="mb-4 text-xs font-mono uppercase tracking-wider text-[var(--text-muted)]">
        System Architecture Flow
      </p>
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {layers.map((layer, index) => (
          <div key={layer.name} className="flex flex-1 flex-col lg:flex-row lg:items-center gap-3 min-w-0">
            <div className="flex-1 min-w-0 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-surface)] p-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                  0{index + 1}
                </span>
                <Badge variant="accent">Layer</Badge>
              </div>
              <h3 className="mt-2 font-display text-sm sm:text-base font-bold text-[var(--text-primary)]">
                {layer.name}
              </h3>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                {layer.responsibility}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {layer.stack.map((tech) => (
                  <Badge key={tech} variant="default">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {index < layers.length - 1 ? (
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center justify-center text-[var(--accent-primary)]"
              >
                <ArrowDown className="h-4 w-4 lg:hidden" />
                <ArrowRight className="hidden h-4 w-4 lg:block" />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
