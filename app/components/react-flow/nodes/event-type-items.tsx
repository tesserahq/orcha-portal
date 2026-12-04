import { useState } from 'react'
import { Button } from '@shadcn/ui/button'
import { Badge } from '@shadcn/ui/badge'
import { Popover, PopoverContent, PopoverTrigger } from '@shadcn/ui/popover'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@shadcn/ui/command'
import { Check, ChevronsUpDown, X } from 'lucide-react'
import { getEventTypes, MAX_EVENT_TYPES } from './event-types'

interface IEventTypeItemsProps {
  parameter?: Record<string, unknown>
  onChange: (field: string, value: string[]) => void
  eventTypes?: string[]
  isLoading?: boolean
}

export default function EventTypeItems({
  parameter,
  onChange,
  eventTypes = [],
  isLoading,
}: IEventTypeItemsProps) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [search, setSearch] = useState('')
  const selected = getEventTypes(parameter)
  const options = [...new Set([...eventTypes, ...selected])]
  const customType = search.trim()

  const handleToggle = (value: string): void => {
    if (selected.includes(value)) {
      onChange(
        'event_types',
        selected.filter((type) => type !== value)
      )
      return
    }
    if (selected.length >= MAX_EVENT_TYPES) return
    onChange('event_types', [...selected, value])
    setSearch('')
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1">
        {selected.map((type) => (
          <Badge
            key={type}
            variant="secondary"
            className="max-w-full gap-1 whitespace-normal break-all">
            {type}
            <button type="button" aria-label={`Remove ${type}`} onClick={() => handleToggle(type)}>
              <X className="size-3" />
            </button>
          </Badge>
        ))}
      </div>
      <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            role="combobox"
            aria-expanded={popoverOpen}
            className="w-full justify-between bg-card">
            {isLoading ? 'Loading event types…' : 'Select or add event types'}
            <ChevronsUpDown className="opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="w-full p-0">
          <Command>
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder="Search or enter an event type…"
            />
            <CommandList>
              <CommandEmpty>No event types found</CommandEmpty>
              <CommandGroup>
                {options.map((type) => (
                  <CommandItem
                    key={type}
                    value={type}
                    disabled={!selected.includes(type) && selected.length >= MAX_EVENT_TYPES}
                    onSelect={() => handleToggle(type)}>
                    {selected.includes(type) && <Check className="size-4" />}
                    {type}
                  </CommandItem>
                ))}
                {customType && !options.includes(customType) && (
                  <CommandItem
                    value={customType}
                    disabled={selected.length >= MAX_EVENT_TYPES}
                    onSelect={() => handleToggle(customType)}>
                    Add &quot;{customType}&quot;
                  </CommandItem>
                )}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      <p
        className="text-xs text-muted-foreground"
        role={selected.length === 0 ? 'alert' : undefined}>
        {selected.length === 0
          ? 'Select at least one event type.'
          : `${selected.length} of ${MAX_EVENT_TYPES} event types selected.`}
      </p>
    </div>
  )
}
