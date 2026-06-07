import type { SlotId } from '../types'

export const EQUIPMENT_SLOTS: { id: SlotId; name: string; icon: string }[] = [
  { id: 'helmet', name: 'Helmet', icon: '🪖' },
  { id: 'body', name: 'Body Armour', icon: '👕' },
  { id: 'gloves', name: 'Gloves', icon: '🧤' },
  { id: 'boots', name: 'Boots', icon: '👢' },
  { id: 'belt', name: 'Belt', icon: '🔗' },
  { id: 'amulet', name: 'Amulet', icon: '📿' },
  { id: 'ring1', name: 'Ring 1', icon: '💍' },
  { id: 'ring2', name: 'Ring 2', icon: '💍' },
]

export const STORAGE_KEY = 'poe2-resistance-tracker-state'
