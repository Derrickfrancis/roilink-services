import { TrendingUp } from 'lucide-react'

const sources = [
  { id: 'crm', label: 'CRM', x: 56, y: 72 },
  { id: 'erp', label: 'ERP', x: 56, y: 156 },
  { id: 'sheets', label: 'SHEETS', x: 56, y: 240 },
  { id: 'support', label: 'SUPPORT', x: 56, y: 324 },
]

const hub = { x: 300, y: 198 }
const outcome = { x: 520, y: 198 }

function curve(from, to) {
  const midX = (from.x + to.x) / 2
  return `M${from.x},${from.y} C${midX},${from.y} ${midX},${to.y} ${to.x},${to.y}`
}

/**
 * The page's signature visual: scattered data sources flowing through a
 * central RoiLink hub into a single measurable outcome. Illustrates the
 * "every data point, linked to a return" idea rather than a stock photo.
 */
export default function LinkDiagram() {
  return (
    <div className="relative mx-auto aspect-[560/420] w-full max-w-xl">
      <svg viewBox="0 0 560 420" fill="none" className="h-full w-full" aria-hidden="true">
        {sources.map((s) => (
          <path
            key={s.id}
            d={curve(s, hub)}
            className="rl-dash text-lead-300 dark:text-lead-700"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        ))}

        <path
          d={curve(hub, outcome)}
          className="rl-dash text-spring-500 dark:text-spring-400"
          stroke="currentColor"
          strokeWidth="2"
        />

        {sources.map((s) => (
          <g key={`node-${s.id}`}>
            <circle
              cx={s.x}
              cy={s.y}
              r="5"
              className="text-lead-500 dark:text-lead-300"
              fill="currentColor"
            />
            <text
              x={s.x + 14}
              y={s.y + 4}
              className="font-mono text-[10px] tracking-wider fill-paper-muted dark:fill-ink-muted"
            >
              {s.label}
            </text>
          </g>
        ))}

        <circle
          cx={hub.x}
          cy={hub.y}
          r="26"
          className="rl-pulse text-lead-400/20 dark:text-spring-400/15"
          fill="currentColor"
        />
        <circle
          cx={hub.x}
          cy={hub.y}
          r="13"
          className="text-lead-600 dark:text-spring-400"
          fill="currentColor"
        />
        <text
          x={hub.x}
          y={hub.y + 40}
          textAnchor="middle"
          className="font-mono text-[10px] tracking-wider fill-paper-muted dark:fill-ink-muted"
        >
          ROILINK HUB
        </text>
      </svg>

      <div className="absolute right-2 top-1/2 w-40 -translate-y-1/2 sm:right-4">
        <div className="card rounded-xl p-3 shadow-sm">
          <div className="flex items-center gap-1.5 text-spring-500 dark:text-spring-400">
            <TrendingUp size={14} />
            <span className="font-mono text-lg font-medium text-paper-text dark:text-ink-text">
              +38%
            </span>
          </div>
          <p className="mt-1 text-[11px] text-paper-muted dark:text-ink-muted">
            Avg. ROI lift in 90 days
          </p>
        </div>
      </div>
    </div>
  )
}
