export type ResistanceType = 'fire' | 'cold' | 'lightning' | 'chaos'

export type SlotId =
  | 'helmet'
  | 'body'
  | 'gloves'
  | 'boots'
  | 'belt'
  | 'amulet'
  | 'ring1'
  | 'ring2'

export interface EquipmentSlot {
  id: SlotId
  name: string
  icon: string
  resistances: Record<ResistanceType, number>
}

export type EquipmentState = Record<SlotId, EquipmentSlot>

export const RESISTANCE_CAP = 75

export const RESISTANCE_LABELS: Record<ResistanceType, string> = {
  fire: 'Fire',
  cold: 'Cold',
  lightning: 'Lightning',
  chaos: 'Chaos',
}

export const RESISTANCE_ICONS: Record<ResistanceType, string> = {
  fire: '🔥',
  cold: '❄️',
  lightning: '⚡',
  chaos: '☠️',
}
