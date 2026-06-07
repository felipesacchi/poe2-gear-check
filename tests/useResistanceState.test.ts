import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useResistanceState } from '../src/hooks/useResistanceState'

describe('useResistanceState', () => {
  it('initializes with all slots at zero resistances', () => {
    const { result } = renderHook(() => useResistanceState())
    const state = result.current.state

    for (const slot of Object.values(state)) {
      expect(slot.resistances.fire).toBe(0)
      expect(slot.resistances.cold).toBe(0)
      expect(slot.resistances.lightning).toBe(0)
      expect(slot.resistances.chaos).toBe(0)
    }
  })

  it('updates a single resistance value', () => {
    const { result } = renderHook(() => useResistanceState())

    act(() => {
      result.current.updateResistance('helmet', 'fire', 30)
    })

    expect(result.current.state.helmet.resistances.fire).toBe(30)
  })

  it('computes total resistances', () => {
    const { result } = renderHook(() => useResistanceState())

    act(() => {
      result.current.updateResistance('helmet', 'fire', 30)
      result.current.updateResistance('body', 'fire', 20)
      result.current.updateResistance('gloves', 'cold', 45)
    })

    expect(result.current.totals.fire).toBe(50)
    expect(result.current.totals.cold).toBe(45)
  })
})
