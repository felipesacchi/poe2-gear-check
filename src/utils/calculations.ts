import type { EquipmentState, ResistanceType } from '../types'
import { RESISTANCE_CAP } from '../types'

const RESISTANCE_TYPES: ResistanceType[] = ['fire', 'cold', 'lightning', 'chaos']

export function sumResistances(state: EquipmentState): Record<ResistanceType, number> {
  const totals: Record<ResistanceType, number> = { fire: 0, cold: 0, lightning: 0, chaos: 0 }
  for (const slot of Object.values(state)) {
    for (const type of RESISTANCE_TYPES) {
      totals[type] += slot.resistances[type]
    }
  }
  return totals
}

export function missingForCap(value: number): number {
  return Math.max(0, RESISTANCE_CAP - value)
}

export function isAtCap(value: number): boolean {
  return value >= RESISTANCE_CAP
}
