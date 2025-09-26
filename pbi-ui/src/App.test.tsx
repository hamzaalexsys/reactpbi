import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

vi.mock('./api', () => ({
  fetchDistinct: vi.fn(async (dim: string) => {
    if (dim.includes('FiscalYear')) return ['2024', '2025']
    if (dim.includes('MonthName')) return ['Jan', 'Feb']
    if (dim.includes('BusinessUnit')) return ['BU1']
    if (dim.includes('Portfolio')) return ['PF1']
    if (dim.includes('Program')) return ['P1']
    return []
  }),
  fetchKpis: vi.fn(async () => ({
    mesures_revenue_actual: 1,
    mesures_gm_actual: 2,
    mesures_total_hours_actual: 3,
  })),
}))

describe('App', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  it('renders KPI titles', async () => {
    render(<App />)
    expect(await screen.findByText(/mesures_revenue_actual/i)).toBeInTheDocument()
    expect(await screen.findByText(/mesures_gm_actual/i)).toBeInTheDocument()
    expect(await screen.findByText(/mesures_total_hours_actual/i)).toBeInTheDocument()
  })
})


