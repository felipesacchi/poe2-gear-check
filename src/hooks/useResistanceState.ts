import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import type { EquipmentState, SlotId, ResistanceType } from '../types'
import { EQUIPMENT_SLOTS } from '../utils/constants'
import { sumResistances } from '../utils/calculations'
import { saveState, loadState } from '../utils/storage'

function createInitialState(): EquipmentState {
  const slots = EQUIPMENT_SLOTS.map(slot => ({
    ...slot,
    resistances: { fire: 0, cold: 0, lightning: 0, chaos: 0 },
  }))
  return Object.fromEntries(slots.map(s => [s.id, s])) as EquipmentState
}

export function useResistanceState() {
  const [state, setState] = useState<EquipmentState>(() => {
    return loadState() ?? createInitialState()
  })

  const totals = useMemo(() => sumResistances(state), [state])

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      saveState(state)
    }, 500)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [state])

  const updateResistance = useCallback(
    (slotId: SlotId, resistance: ResistanceType, value: number) => {
      setState(prev => ({
        ...prev,
        [slotId]: {
          ...prev[slotId],
          resistances: {
            ...prev[slotId].resistances,
            [resistance]: Math.max(0, value),
          },
        },
      }))
    },
    [],
  )

  return { state, totals, updateResistance }
}
