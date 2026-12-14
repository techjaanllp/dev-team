import { expect, test } from 'claude-code/testing'

const PANE = {
  plugin: 'dev-team',
  component: 'Pane',
  requestId: 'agents-board',
  props: {
    title: 'Agents Board',
    isFocused: false,
    bodyColumns: 60,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 30 },
    view: {},
  },
} as const

// What the engine adds to every spawn; the tests only vary the call itself.
const SPAWN = {
  provider: { plugin: 'engine', tier: 'core' },
  parentModel: 'test-model',
  background: true,
  fork: false,
} as const

test('the pane is empty before any agent runs', async $ => {
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect((await ui.find({ type: 'Text', text: /No agents yet/ }))?.text).toMatch(/No agents yet/)
  await ui.unmount()
})

test('a running agent shows its card, bubble and stage, on every surface', async ($, on) => {
  // Stand-ins for the engine.
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('agent.spawn', () => ({ model: 'test-model', agentId: 'a1' }))
  on('tool.call', () => ({ result: {} }))

  await $.agent.spawn({ ...SPAWN,
    tool_use_id: 'call-1',
    prompt: 'Build the to-do list UI',
    description: 'Build to-do UI',
    subagentType: 'dev-team:developer',
  })
  await $.tool.call({ tool: 'Read', file_path: 'C:/proj/src/app.js', agentId: 'a1' })

  for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /Developer/ }))?.text).toMatch(/Developer/)
    expect((await ui.find({ type: 'Text', text: /Reading app\.js/ }))?.text).toMatch(/Reading app\.js/)
    expect((await ui.find({ type: 'Text', text: /run 1 · Build/ }))?.text).toMatch(/run 1 · Build/)
    expect((await ui.find({ type: 'Text', text: /1 tool calls/ }))?.text).toMatch(/1 tool calls/)
    await ui.unmount()
  }
})

test('every agent is pictured with the whole animated robot.svg in a rounded rectangle', async ($, on) => {
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('agent.spawn', () => ({ model: 'test-model', agentId: 's1' }))
  on('agent.report', () => ({ text: 'Audit done' }) as never)
  // Stands in for the disk: records which file the pane asks for.
  const read: string[] = []
  const file = '<svg id="robot-file"/>'
  on('fs.read', (_, e) => {
    read.push(e.path)
    return { value: file }
  })

  await $.agent.spawn({ ...SPAWN,
    tool_use_id: 'call-s',
    prompt: 'Audit the app',
    description: 'Security audit',
    subagentType: 'dev-team:security',
  })

  for (const [width, height] of [[130, 156], [40, 48]] as const) {
    const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
    const picture = await ui.find({ type: 'Svg' })
    expect(picture?.props.width).toBe(width)
    expect(picture?.props.height).toBe(height)
    expect(picture?.props.isInteractive).toBe(true)
    expect(String(picture?.props.source)).toContain(file) // the file itself, unedited
    expect(picture?.props.source).toMatch(/<rect width="1000" height="1200" rx="90"/)
    await ui.unmount()
    // Finished: the same picture, smaller.
    await $.agent.report({ agentId: 's1', status: 'completed', text: 'Audit done' } as never)
  }
  expect(read.every(path => /assets[\\/]robot\.svg$/.test(path))).toBe(true)
  expect(read.length).toBeGreaterThan(0)
})

test('every agent gets a card and opens the board, whatever plugin it is from', async ($, on) => {
  const opened: string[] = []
  on('ui.open', (_, e) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  let n = 0
  on('agent.spawn', () => ({ model: 'test-model', agentId: `o${++n}` }))

  for (const subagentType of ['general-purpose', 'other-plugin:developer', 'dev-team:docs-writer', 'constructor'])
    await $.agent.spawn({ ...SPAWN, tool_use_id: subagentType, prompt: 'Work', description: 'Work', subagentType })
  expect(opened).toEqual(['agents-board', 'agents-board', 'agents-board', 'agents-board'])

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  for (const name of [/General purpose/, /Developer/, /Docs writer/, /Constructor/])
    expect((await ui.find({ type: 'Text', text: name }))?.text).toMatch(name)
  // No row of stages at the top.
  expect(await ui.find({ type: 'Text', text: /○ Plan/ })).toBeUndefined()
  await ui.unmount()
})

test('a prompt the person sends opens the board; a background notice does not', async ($, on) => {
  const opened: string[] = []
  on('ui.open', (_, e) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  on('prompt.submit', (_, e) => ({ text: e.text }) as never)
  const submit = (kind: string) =>
    $.prompt.submit({ text: 'hello', turnId: undefined, wait: false, origin: { kind } } as never)

  await submit('task-notification')
  await submit('peer')
  expect(opened).toEqual([])
  for (const kind of ['composer', 'sdk', 'bridge']) await submit(kind)
  expect(opened).toEqual(['agents-board', 'agents-board', 'agents-board'])
})

test('a second run of the same agent counts as a loop', async ($, on) => {
  on('ui.open', () => ({ value: { isPlaced: true } }))
  let n = 0
  on('agent.spawn', () => ({ model: 'test-model', agentId: `t${++n}` }))

  for (const id of ['call-a', 'call-b']) {
    await $.agent.spawn({ ...SPAWN,
      tool_use_id: id,
      prompt: 'Run the tests',
      description: 'Run tests',
      subagentType: 'dev-team:tester',
    })
  }

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect((await ui.find({ type: 'Text', text: /run 2 · Test/ }))?.text).toMatch(/run 2 · Test/)
  expect((await ui.find({ type: 'Text', text: /Loops: tester ×2/ }))?.text).toMatch(/tester ×2/)
  await ui.unmount()
})

test('the right-click menu has a row that opens the pane', async ($, on) => {
  const opened: string[] = []
  on('ui.open', (_, e) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })

  const ui = await $.ui.mount({ plugin: 'dev-team', surface: 'desktop', component: 'ContextMenu', props: {} })
  expect((await ui.find({ type: 'Button' }))?.text).toMatch(/Show Agents Board/)
  await ui.press({ key: 'show-agents-board' })
  expect(opened).toEqual(['agents-board'])
  await ui.unmount()
})

test('while the lead works alone, the pane shows a Tech lead card with its latest action', async ($, on) => {
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('tool.call', () => ({ result: {} }))

  await $.turn.start({ text: 'fix the ad', turnId: 't1' })
  await $.tool.call({ tool: 'Grep', pattern: 'onResume' })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...PANE, surface })
    expect((await ui.find({ type: 'Text', text: /Tech lead/ }))?.text).toMatch(/Tech lead/)
    expect((await ui.find({ type: 'Text', text: /Searching for "onResume"/ }))?.text).toMatch(/onResume/)
    expect((await ui.find({ type: 'Text', text: /1 tool calls/ }))?.text).toMatch(/1 tool calls/)
    expect(await ui.find({ type: 'Text', text: /No agents yet/ })).toBeUndefined()
    await ui.unmount()
  }
})

test('the Tech lead card gives way to an agent card, and goes when the turn ends', async ($, on) => {
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('agent.spawn', () => ({ model: 'test-model', agentId: 'l1' }))
  on('turn.complete', () => ({ text: '' }))

  await $.turn.start({ text: 'fix it', turnId: 't2' })
  await $.agent.spawn({ ...SPAWN,
    tool_use_id: 'call-l',
    prompt: 'Write the failing test',
    description: 'Regression test',
    subagentType: 'dev-team:tester',
  })

  let ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Tech lead/ })).toBeUndefined()
  expect((await ui.find({ type: 'Text', text: /Tester/ }))?.text).toMatch(/Tester/)
  await ui.unmount()

  await $.turn.complete({ answer: '', durationMs: 5, isAborted: false, turnId: 't2', reason: 'answer' } as never)
  ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await ui.find({ type: 'Text', text: /Tech lead/ })).toBeUndefined()
  await ui.unmount()
})
