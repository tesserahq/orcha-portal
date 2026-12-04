import type { INodeProperty } from '@/types/workflow'

export const EVENT_TRIGGER_KIND = 'orcha-nodes.base.event_received'
export const MAX_EVENT_TYPES = 20

export const getEventTypes = (parameters: Record<string, unknown> = {}): string[] => {
  const values = Array.isArray(parameters.event_types) ? parameters.event_types : []
  const legacy = typeof parameters.event_type === 'string' ? [parameters.event_type] : []
  return [
    ...new Set(
      [...values, ...legacy].filter(
        (value): value is string => typeof value === 'string' && value.trim().length > 0
      )
    ),
  ]
}

export const normalizeEventParameters = (
  kind: unknown,
  parameters: Record<string, unknown> = {}
): Record<string, unknown> => {
  if (kind !== EVENT_TRIGGER_KIND) return parameters
  const { event_type: _legacy, ...rest } = parameters
  return { ...rest, event_types: getEventTypes(parameters) }
}

export const upgradeEventProperties = (
  kind: unknown,
  properties: INodeProperty[] = []
): INodeProperty[] => {
  if (kind !== EVENT_TRIGGER_KIND) return properties
  const rest = properties.filter(({ name }) => name !== 'event_type' && name !== 'event_types')
  return [
    {
      name: 'event_types',
      display_name: 'Event Types',
      type: 'multiOptions',
      default: [],
      description: 'Select between 1 and 20 exact event types.',
    },
    ...rest,
  ]
}
