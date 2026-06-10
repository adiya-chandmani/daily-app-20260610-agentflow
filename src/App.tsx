import { useMemo, useState } from 'react'
import './App.css'
import { createWorkflowPlan, type Priority } from './planner'

const examples = [
  'Turn messy customer feedback into a weekly product brief',
  'Prepare a creator launch plan for a new AI template pack',
  'Review pull requests with parallel specialist agents',
]

function App() {
  const [task, setTask] = useState(examples[0])
  const [context, setContext] = useState(
    'Small team, one afternoon, needs a repeatable workflow with human approval.',
  )
  const [output, setOutput] = useState('a one-page runbook')
  const [priority, setPriority] = useState<Priority>('speed')
  const [copied, setCopied] = useState(false)

  const plan = useMemo(
    () => createWorkflowPlan({ task, context, output, priority }),
    [context, output, priority, task],
  )

  async function copyPlan() {
    await navigator.clipboard.writeText(plan.handoffBrief)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <main className="app-shell">
      <section className="intro">
        <div>
          <p className="eyebrow">Daily App Builder · AI agent workflow trend</p>
          <h1>AgentFlow Brief</h1>
          <p className="lede">
            Convert a fuzzy task into a practical multi-agent workflow with roles,
            handoffs, and QA checkpoints.
          </p>
        </div>
        <div className="trend-note">
          <strong>Trend signal</strong>
          <span>AI workflow automation and agent orchestration are showing up across Product Hunt, news, and open-source lists this week.</span>
        </div>
      </section>

      <section className="workspace">
        <form className="panel" onSubmit={(event) => event.preventDefault()}>
          <label>
            Task
            <textarea
              value={task}
              onChange={(event) => setTask(event.target.value)}
              rows={3}
            />
          </label>

          <label>
            Context
            <textarea
              value={context}
              onChange={(event) => setContext(event.target.value)}
              rows={4}
            />
          </label>

          <label>
            Desired output
            <input
              value={output}
              onChange={(event) => setOutput(event.target.value)}
            />
          </label>

          <fieldset>
            <legend>Optimization</legend>
            <div className="segments">
              {(['speed', 'quality', 'risk'] as const).map((option) => (
                <button
                  className={priority === option ? 'active' : ''}
                  key={option}
                  onClick={() => setPriority(option)}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="examples">
            {examples.map((example) => (
              <button key={example} onClick={() => setTask(example)} type="button">
                {example}
              </button>
            ))}
          </div>
        </form>

        <section className="plan" aria-live="polite">
          <div className="plan-header">
            <div>
              <p className="eyebrow">Generated runbook</p>
              <h2>{plan.title}</h2>
            </div>
            <button className="copy-button" onClick={copyPlan} type="button">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="grid">
            <article>
              <h3>Agents</h3>
              <ul>
                {plan.agents.map((agent) => (
                  <li key={agent}>{agent}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>QA gates</h3>
              <ul>
                {plan.checkpoints.map((checkpoint) => (
                  <li key={checkpoint}>{checkpoint}</li>
                ))}
              </ul>
            </article>
          </div>

          <article className="runbook">
            <h3>Execution path</h3>
            <ol>
              {plan.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </article>

          <pre>{plan.handoffBrief}</pre>
        </section>
      </section>
    </main>
  )
}

export default App
