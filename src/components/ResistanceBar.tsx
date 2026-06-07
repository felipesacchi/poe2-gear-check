import { missingForCap, isAtCap } from '../utils/calculations'

interface ResistanceBarProps {
  label: string
  icon: string
  value: number
  cap: number
}

function getBarColor(value: number, cap: number): string {
  if (value >= cap) return 'bg-green-500'
  if (value >= cap * 0.66) return 'bg-yellow-500'
  return 'bg-red-500'
}

export function ResistanceBar({ label, icon, value, cap }: ResistanceBarProps) {
  const atCap = isAtCap(value)
  const missing = missingForCap(value)
  const percent = Math.min(100, (value / cap) * 100)

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="flex items-center gap-2 text-neutral-200">
          <span>{icon}</span>
          <span>{label}</span>
        </span>
        <span className="text-neutral-400">
          {value} / {cap}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-700">
        <div
          className={`h-full rounded-full transition-all duration-300 ${getBarColor(value, cap)}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="text-right text-xs">
        {atCap ? (
          <span className="font-medium text-green-400">Cap! ✓</span>
        ) : (
          <span className="text-red-400">falta {missing}</span>
        )}
      </div>
    </div>
  )
}
