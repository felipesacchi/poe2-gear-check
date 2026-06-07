import { describe, it, expect } from 'vitest'
import { sumResistances, missingForCap, isAtCap } from '../src/utils/calculations'
import type { EquipmentState, SlotId } from '../src/types'

function makeEmptyState(): EquipmentState {
  const slots: SlotId[] = ['helmet', 'body', 'gloves', 'boots', 'belt', 'amulet', 'ring1', 'ring2']
  return Object.fromEntries(
    slots.map(id => [id, { id, name: id, icon: '', resistances: { fire: 0, cold: 0, lightning: 0, chaos: 0 } }])
  ) as EquipmentState
}

describe('sumResistances', () => {
  it('returns 0 for empty state', () => {
    const result = sumResistances(makeEmptyState())
    expect(result).toEqual({ fire: 0, cold: 0, lightning: 0, chaos: 0 })
  })

  it('sums resistances across all slots', () => {
    const state = makeEmptyState()
    state.helmet.resistances.fire = 30
    state.helmet.resistances.cold = 15
    state.body.resistances.fire = 20
    state.body.resistances.lightning = 40
    state.gloves.resistances.chaos = 12

    const result = sumResistances(state)
    expect(result.fire).toBe(50)
    expect(result.cold).toBe(15)
    expect(result.lightning).toBe(40)
    expect(result.chaos).toBe(12)
  })
})

describe('missingForCap', () => {
  it('returns positive difference when under cap', () => {
    expect(missingForCap(50)).toBe(25)
  })

  it('returns 0 when at cap', () => {
    expect(missingForCap(75)).toBe(0)
  })

  it('returns 0 when over cap', () => {
    expect(missingForCap(100)).toBe(0)
  })
})

describe('isAtCap', () => {
  it('returns false when under cap', () => {
    expect(isAtCap(50)).toBe(false)
  })

  it('returns true when at cap', () => {
    expect(isAtCap(75)).toBe(true)
  })

  it('returns true when over cap', () => {
    expect(isAtCap(100)).toBe(true)
  })
})
