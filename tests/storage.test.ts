import { describe, it, expect, beforeEach } from 'vitest'
import { saveState, loadState } from '../src/utils/storage'
import type { EquipmentState } from '../src/types'

const STORAGE_KEY = 'poe2-resistance-tracker-state'

beforeEach(() => {
  localStorage.clear()
})

describe('saveState', () => {
  it('saves state to localStorage as JSON', () => {
    const state = {} as EquipmentState
    saveState(state)
    expect(localStorage.getItem(STORAGE_KEY)).toBe(JSON.stringify(state))
  })
})

describe('loadState', () => {
  it('returns null when no saved state', () => {
    expect(loadState()).toBeNull()
  })

  it('loads and parses saved state', () => {
    const state = { test: true } as unknown as EquipmentState
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    expect(loadState()).toEqual(state)
  })

  it('returns null on corrupt JSON', () => {
    localStorage.setItem(STORAGE_KEY, '{corrupt}')
    expect(loadState()).toBeNull()
  })
})
