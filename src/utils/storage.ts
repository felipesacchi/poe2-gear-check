import type { EquipmentState } from '../types'
import { STORAGE_KEY } from './constants'

export function saveState(state: EquipmentState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage might be full or unavailable
  }
}

export function loadState(): EquipmentState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as EquipmentState
  } catch {
    return null
  }
}
