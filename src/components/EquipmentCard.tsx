import type { EquipmentSlot, ResistanceType, SlotId } from '../types'
import { RESISTANCE_ICONS } from '../types'

const RESISTANCE_TYPES: ResistanceType[] = ['fire', 'cold', 'lightning', 'chaos']

const RESISTANCE_COLORS: Record<ResistanceType, string> = {
  fire: 'border-red-400 focus:ring-red-400',
  cold: 'border-blue-400 focus:ring-blue-400',
  lightning: 'border-yellow-400 focus:ring-yellow-400',
  chaos: 'border-purple-400 focus:ring-purple-400',
}

interface EquipmentCardProps {
  slot: EquipmentSlot
  onResistanceChange: (slotId: SlotId, type: ResistanceType, value: number) => void
}

export function EquipmentCard({ slot, onResistanceChange }: EquipmentCardProps) {
  return (
    <div className="rounded-xl border border-neutral-700 bg-neutral-800 p-3 sm:p-4">
      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400 sm:mb-3">
        {slot.name}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1 sm:gap-3">
        {RESISTANCE_TYPES.map(type => (
          <div key={type} className="flex items-center gap-1.5 sm:flex-col sm:items-center sm:gap-1">
            <span className="text-sm sm:text-xs">{RESISTANCE_ICONS[type]}</span>
            <input
              type="number"
              min={0}
              max={200}
              value={slot.resistances[type]}
              aria-label={type}
              onChange={e => {
                const val = parseInt(e.target.value, 10)
                onResistanceChange(slot.id, type, isNaN(val) ? 0 : val)
              }}
              onFocus={e => e.target.select()}
              className={`w-full rounded-lg border bg-neutral-900 px-2 py-1.5 text-center text-sm text-neutral-100 outline-none focus:ring-2 sm:w-16 ${RESISTANCE_COLORS[type]}`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
