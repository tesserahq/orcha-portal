import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { getEventTypeSummary } from './workflow-trigger-summary.utils'

describe('compact event type summaries', () => {
  it('groups a shared namespace and retains the exact type for each label', () => {
    const types = [
      'com.mylinden.firm.client_invitation.created',
      'com.mylinden.firm.client_invitation.resent',
    ]
    assert.deepEqual(getEventTypeSummary(types), {
      prefix: 'com.mylinden.firm.client_invitation',
      items: [
        { type: types[0], label: 'created' },
        { type: types[1], label: 'resent' },
      ],
    })
  })

  it('keeps unrelated and single types fully qualified', () => {
    assert.deepEqual(getEventTypeSummary(['order.created', 'user.created']), {
      prefix: '',
      items: [
        { type: 'order.created', label: 'order.created' },
        { type: 'user.created', label: 'user.created' },
      ],
    })
    assert.deepEqual(getEventTypeSummary(['order.created']), {
      prefix: '',
      items: [{ type: 'order.created', label: 'order.created' }],
    })
  })

  it('groups only complete dot-separated segments', () => {
    assert.equal(getEventTypeSummary(['order.created', 'orders.updated']).prefix, '')
    assert.deepEqual(
      getEventTypeSummary(['com.order.created', 'com.orders.updated']).items.map(
        ({ label }) => label
      ),
      ['order.created', 'orders.updated']
    )
  })

  it('leaves a nonempty label when one type is a prefix of another', () => {
    assert.deepEqual(getEventTypeSummary(['order.created', 'order.created.v2']), {
      prefix: 'order',
      items: [
        { type: 'order.created', label: 'created' },
        { type: 'order.created.v2', label: 'created.v2' },
      ],
    })
  })

  it('preserves order and removes duplicate or empty entries', () => {
    assert.deepEqual(getEventTypeSummary(['a.resent', 'a.created', 'a.resent', '']), {
      prefix: 'a',
      items: [
        { type: 'a.resent', label: 'resent' },
        { type: 'a.created', label: 'created' },
      ],
    })
    assert.deepEqual(getEventTypeSummary([]), { prefix: '', items: [] })
  })
})
