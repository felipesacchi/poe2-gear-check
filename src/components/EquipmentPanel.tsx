import type { EquipmentState, ResistanceType, SlotId } from '../types'
import { EQUIPMENT_SLOTS } from '../utils/constants'
import { EquipmentCard } from './EquipmentCard'

interface EquipmentPanelProps {
  state: EquipmentState
  onResistanceChange: (slotId: SlotId, type: ResistanceType, value: number) => void
}

export function EquipmentPanel({ state, onResistanceChange }: EquipmentPanelProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-400">
        Equipamentos
      </h2>
      <div className="space-y-2">
        {EQUIPMENT_SLOTS.map(slot => (
          <EquipmentCard
            key={slot.id}
            slot={state[slot.id]}
            onResistanceChange={onResistanceChange}
          />
        ))}
      </div>
    </div>
  )
}
