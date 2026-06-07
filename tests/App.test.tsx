import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../src/App'

describe('App', () => {
  it('renders header and equipment slots', () => {
    render(<App />)
    expect(screen.getByText(/PoE2 Resistance Tracker/i)).toBeDefined()
    expect(screen.getByText(/Helmet/i)).toBeDefined()
    expect(screen.getByText(/Body Armour/i)).toBeDefined()
    expect(screen.getByText(/Resumo/i)).toBeDefined()
  })
})
