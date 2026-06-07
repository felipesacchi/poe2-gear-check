import type { EquipmentSlot, ResistanceType, SlotId } from '../types'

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
    <div className="flex items-center gap-4 rounded-xl border border-neutral-700 bg-neutral-800 p-4">
      <span className="text-2xl">{slot.icon}</span>
      <span className="w-24 text-sm font-semibold text-neutral-200">{slot.name}</span>
      <div className="flex flex-1 gap-2">
        {RESISTANCE_TYPES.map(type => (
          <div key={type} className="flex flex-col items-center gap-1">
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
              className={`w-16 rounded-lg border bg-neutral-900 px-2 py-1 text-center text-sm text-neutral-100 outline-none focus:ring-2 ${RESISTANCE_COLORS[type]}`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
