import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  EVENT_TRIGGER_KIND,
  getEventTypes,
  normalizeEventParameters,
  upgradeEventProperties,
} from './event-types'

describe('event trigger editing', () => {
  it('opens legacy triggers with their original type selected', () => {
    assert.deepEqual(getEventTypes({ event_type: 'a.created' }), ['a.created'])
  })

  it('saves a legacy trigger as a list and preserves its test payload', () => {
    assert.deepEqual(
      normalizeEventParameters(EVENT_TRIGGER_KIND, {
        event_type: 'a.created',
        event_test_payload: { example: true },
      }),
      { event_types: ['a.created'], event_test_payload: { example: true } }
    )
  })

  it('keeps every subscription, including legacy types, once', () => {
    assert.deepEqual(
      getEventTypes({
        event_types: ['a.created', 'a.resent', 'a.created'],
        event_type: 'a.created',
      }),
      ['a.created', 'a.resent']
    )
    assert.deepEqual(getEventTypes({ event_types: ['a.resent'], event_type: 'a.created' }), [
      'a.resent',
      'a.created',
    ])
  })

  it('does not reintroduce a removed legacy type after editing', () => {
    const opened = normalizeEventParameters(EVENT_TRIGGER_KIND, { event_type: 'a.created' })
    assert.deepEqual(
      normalizeEventParameters(EVENT_TRIGGER_KIND, { ...opened, event_types: ['a.resent'] }),
      { event_types: ['a.resent'] }
    )
  })

  it('upgrades saved property definitions to the multi-select and keeps the payload field', () => {
    const properties = upgradeEventProperties(EVENT_TRIGGER_KIND, [
      {
        name: 'event_type',
        display_name: 'Event Type',
        type: 'string',
        default: '',
        description: '',
      },
      {
        name: 'event_test_payload',
        display_name: 'Payload',
        type: 'json',
        default: '',
        description: '',
      },
    ])
    assert.deepEqual(
      properties.map(({ name, type }) => [name, type]),
      [
        ['event_types', 'multiOptions'],
        ['event_test_payload', 'json'],
      ]
    )
    assert.deepEqual(upgradeEventProperties(EVENT_TRIGGER_KIND, properties), properties)
  })

  it('leaves other kinds and their parameters intact', () => {
    const parameters = { event_type: 'some action parameter' }
    assert.equal(normalizeEventParameters('another.kind', parameters), parameters)
    assert.deepEqual(upgradeEventProperties('another.kind', []), [])
  })
})
