import assert from 'node:assert/strict'
import { test } from 'node:test'

import { updateWorkflow } from './workflow.queries'

const config = {
  apiUrl: 'https://orcha.example.test',
  token: 'test-token',
  nodeEnv: 'test' as const,
}

test('listing status update omits graph fields instead of sending an empty graph', async (t) => {
  const requests: RequestInit[] = []
  t.mock.method(globalThis, 'fetch', async (_input: unknown, init: RequestInit) => {
    requests.push(init)
    return Response.json({ id: 'workflow-id' })
  })

  for (const enabled of [false, true]) {
    await updateWorkflow(config, 'workflow-id', { is_active: enabled })
    const request = requests.at(-1)!
    assert.equal(request.method, 'PUT')
    assert.deepEqual(JSON.parse(request.body as string), { is_active: enabled })
  }
})

test('editor update includes the submitted node configuration', async (t) => {
  const nodes = [
    {
      name: 'Access rule created',
      description: 'Trigger',
      kind: 'orcha-nodes.base.event_received',
      parameters: { event_type: 'com.identies.access_rule.created' },
      ui_settings: {},
      properties: [],
    },
  ]
  let body: unknown
  t.mock.method(globalThis, 'fetch', async (_input: unknown, init: RequestInit) => {
    body = JSON.parse(init.body as string)
    return Response.json({ id: 'workflow-id' })
  })

  await updateWorkflow(config, 'workflow-id', { is_active: true, nodes })
  assert.deepEqual(body, { is_active: true, nodes })
})
