import { describe, expect, it } from 'vitest'
import { createWorkflowPlan } from './planner'

describe('createWorkflowPlan', () => {
  it('creates a complete agent workflow from task details', () => {
    const plan = createWorkflowPlan({
      task: 'Summarize customer feedback',
      context: 'Support tickets and sales notes',
      output: 'weekly product brief',
      priority: 'risk',
    })

    expect(plan.agents).toHaveLength(4)
    expect(plan.steps).toHaveLength(5)
    expect(plan.checkpoints).toHaveLength(3)
    expect(plan.handoffBrief).toContain('Summarize customer feedback')
    expect(plan.handoffBrief).toContain('surface risk before execution')
  })

  it('falls back gracefully when the form is empty', () => {
    const plan = createWorkflowPlan({
      task: '   ',
      context: '',
      output: '',
      priority: 'speed',
    })

    expect(plan.title).toBe('Launch an AI-assisted workflow')
    expect(plan.handoffBrief).toContain('No extra context provided')
    expect(plan.handoffBrief).toContain('A concise, reviewable deliverable')
  })
})
