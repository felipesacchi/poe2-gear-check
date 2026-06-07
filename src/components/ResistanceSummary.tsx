import type { ResistanceType } from '../types'
import { RESISTANCE_CAP, RESISTANCE_LABELS, RESISTANCE_ICONS } from '../types'
import { ResistanceBar } from './ResistanceBar'

const RESISTANCE_TYPES: ResistanceType[] = ['fire', 'cold', 'lightning', 'chaos']

interface ResistanceSummaryProps {
  totals: Record<ResistanceType, number>
}

export function ResistanceSummary({ totals }: ResistanceSummaryProps) {
  const allAtCap = RESISTANCE_TYPES.every(t => totals[t] >= RESISTANCE_CAP)

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
        Resumo
      </h2>
      <div className="space-y-4 rounded-xl border border-neutral-700 bg-neutral-800 p-4">
        {RESISTANCE_TYPES.map(type => (
          <ResistanceBar
            key={type}
            label={RESISTANCE_LABELS[type]}
            icon={RESISTANCE_ICONS[type]}
            value={totals[type]}
            cap={RESISTANCE_CAP}
          />
        ))}
        {allAtCap && (
          <div className="rounded-lg bg-green-900/40 px-3 py-2 text-center text-sm font-medium text-green-400">
            Todas as resistências no cap!
          </div>
        )}
      </div>
    </div>
  )
}
