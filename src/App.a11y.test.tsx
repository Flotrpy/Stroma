import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'
import App from './App'

// jsdom has no layout or paint, so colour contrast and visibility rules cannot run.
// Everything else in axe's WCAG 2.x A/AA rule set can: roles, names, labels, landmarks, ids.
const RULES = { runOnly: { type: 'tag' as const, values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, rules: { 'color-contrast': { enabled: false } } }

describe('accessibility (axe-core)', () => {
  it('the landing page and studio have no A/AA violations that jsdom can detect', async () => {
    const { container } = render(<App />)
    const result = await axe.run(container, RULES)
    const summary = result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)
    expect(summary).toEqual([])
  })
})
