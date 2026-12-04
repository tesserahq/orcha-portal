import { Button } from '@shadcn/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@shadcn/ui/popover'
import { Copy } from 'lucide-react'
import { toast } from 'sonner'
import { getEventTypeSummary } from './workflow-trigger-summary.utils'

interface Props {
  types?: string[]
}

const handleCopyEventType = async (type: string): Promise<void> => {
  try {
    await navigator.clipboard.writeText(type)
    toast.success('Event type copied')
  } catch {
    toast.error('Could not copy event type')
  }
}

const EventTypeDetails = ({ type }: { type: string }) => (
  <div className="flex min-w-0 items-start gap-2">
    <code className="min-w-0 flex-1 select-text break-all text-xs">{type}</code>
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-6 shrink-0"
      aria-label={`Copy event type ${type}`}
      onClick={() => handleCopyEventType(type)}>
      <Copy className="size-3.5" aria-hidden="true" />
    </Button>
  </div>
)

const chipClassName =
  'inline-flex min-w-0 max-w-full items-center rounded-md border border-border bg-muted/40 px-2 py-0.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export const WorkflowTriggerSummary = ({ types = [] }: Props) => {
  const { prefix, items } = getEventTypeSummary(types)
  if (items.length === 0) return null

  return (
    <div className="min-w-0 max-w-full space-y-1" role="group" aria-label="Trigger event types">
      {prefix && (
        <p className="truncate font-mono text-[11px] text-muted-foreground" title={prefix}>
          {prefix}
        </p>
      )}
      <div className="flex min-w-0 flex-wrap gap-1">
        {items.slice(0, 2).map(({ type, label }) => (
          <Popover key={type}>
            <PopoverTrigger asChild>
              <button
                type="button"
                title={type}
                aria-label={`Event type ${type}`}
                className={chipClassName}>
                <span className="max-w-56 truncate">{label}</span>
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-80 max-w-[calc(100vw-2rem)]"
              aria-label="Event type details">
              <EventTypeDetails type={type} />
            </PopoverContent>
          </Popover>
        ))}
        {items.length > 2 && (
          <Popover>
            <PopoverTrigger asChild>
              <button
                type="button"
                className={chipClassName}
                aria-label={`Show all ${items.length} event types`}>
                +{items.length - 2} more
              </button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-96 max-w-[calc(100vw-2rem)]"
              aria-label="All event types">
              <p className="mb-3 text-sm font-medium">Event types ({items.length})</p>
              <ul className="max-h-64 space-y-3 overflow-y-auto">
                {items.map(({ type }) => (
                  <li key={type}>
                    <EventTypeDetails type={type} />
                  </li>
                ))}
              </ul>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </div>
  )
}
