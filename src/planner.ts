export type Priority = 'speed' | 'quality' | 'risk'

export type WorkflowInput = {
  task: string
  context: string
  output: string
  priority: Priority
}

export type WorkflowPlan = {
  title: string
  agents: string[]
  steps: string[]
  checkpoints: string[]
  handoffBrief: string
}

const priorityLabels: Record<Priority, string> = {
  speed: 'ship fast with visible review points',
  quality: 'raise quality before expanding scope',
  risk: 'surface risk before execution',
}

export function createWorkflowPlan(input: WorkflowInput): WorkflowPlan {
  const task = input.task.trim() || 'Launch an AI-assisted workflow'
  const context = input.context.trim() || 'No extra context provided'
  const output = input.output.trim() || 'A concise, reviewable deliverable'
  const priority = priorityLabels[input.priority]

  const title = `${task.slice(0, 64)}${task.length > 64 ? '...' : ''}`

  const agents = [
    `Scout: collect current context, constraints, and source links for "${title}"`,
    `Planner: turn the context into a short execution path optimized to ${priority}`,
    `Builder: produce the first usable version of ${output}`,
    `Reviewer: check correctness, missing assumptions, and user-facing clarity`,
  ]

  const steps = [
    `Intake: restate the task, desired output, and non-goals from this context: ${context}`,
    'Scout pass: gather only the evidence needed to remove obvious uncertainty.',
    'Plan pass: create a small task graph with owners, dependencies, and stop conditions.',
    `Build pass: draft ${output} with the smallest complete feature set.`,
    'Review pass: run the checklist, mark risks, and decide ship/fix/stop.',
  ]

  const checkpoints = [
    'Before build: every agent has one responsibility and one expected artifact.',
    'Before handoff: unresolved assumptions are named instead of hidden.',
    'Before ship: the output has a verification command, review question, or acceptance check.',
  ]

  const handoffBrief = [
    `Goal: ${task}`,
    `Context: ${context}`,
    `Output: ${output}`,
    `Priority: ${priority}`,
    '',
    'Agents:',
    ...agents.map((agent) => `- ${agent}`),
    '',
    'Runbook:',
    ...steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    'QA gates:',
    ...checkpoints.map((checkpoint) => `- ${checkpoint}`),
  ].join('\n')

  return {
    title,
    agents,
    steps,
    checkpoints,
    handoffBrief,
  }
}
