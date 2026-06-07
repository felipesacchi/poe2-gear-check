import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { EquipmentCard } from '../src/components/EquipmentCard'
import type { EquipmentSlot } from '../src/types'

const slot: EquipmentSlot = {
  id: 'helmet',
  name: 'Helmet',
  icon: '🪖',
  resistances: { fire: 0, cold: 0, lightning: 0, chaos: 0 },
}

describe('EquipmentCard', () => {
  it('renders slot name', () => {
    render(<EquipmentCard slot={slot} onResistanceChange={() => {}} />)
    expect(screen.getByText('Helmet')).toBeDefined()
    expect(screen.getByText('🔥')).toBeDefined()
    expect(screen.getByText('❄️')).toBeDefined()
  })

  it('calls onResistanceChange when input changes', () => {
    const onChange = vi.fn()
    render(<EquipmentCard slot={slot} onResistanceChange={onChange} />)

    const input = screen.getByLabelText(/fire/i)
    fireEvent.change(input, { target: { value: '30' } })

    expect(onChange).toHaveBeenCalledWith('helmet', 'fire', 30)
  })
})
