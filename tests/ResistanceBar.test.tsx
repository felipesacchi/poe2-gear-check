import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ResistanceBar } from '../src/components/ResistanceBar'

describe('ResistanceBar', () => {
  it('displays value, cap, and missing amount', () => {
    render(<ResistanceBar label="Fire" icon="🔥" value={50} cap={75} />)
    expect(screen.getByText('🔥')).toBeDefined()
    expect(screen.getByText('Fire')).toBeDefined()
    expect(screen.getByText('50 / 75')).toBeDefined()
    expect(screen.getByText('falta 25')).toBeDefined()
  })

  it('shows "Cap!" when at cap', () => {
    render(<ResistanceBar label="Fire" icon="🔥" value={75} cap={75} />)
    expect(screen.getByText(/cap!/i)).toBeDefined()
  })

  it('shows "Cap!" when over cap', () => {
    render(<ResistanceBar label="Fire" icon="🔥" value={100} cap={75} />)
    expect(screen.getByText(/cap!/i)).toBeDefined()
  })
})
