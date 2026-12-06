import { Button } from '@shadcn/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@shadcn/ui/collapsible'
import { Textarea } from '@shadcn/ui/textarea'
import { ChevronDown, AlignLeft } from 'lucide-react'
import { useId, useState, type ChangeEvent } from 'react'

interface Props {
  description: string
  onChange: (description: string) => void
}

export const WorkflowDescription = ({ description, onChange }: Props) => {
  const [isOpen, setIsOpen] = useState(Boolean(description.trim()))
  const descriptionId = useId()

  const handleDescriptionChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    onChange(event.target.value)
  }

  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="absolute left-4 top-24 z-10 w-80 max-w-[calc(100%-2rem)] rounded-lg border bg-card
        text-card-foreground shadow-sm">
      <CollapsibleTrigger asChild>
        <Button variant="ghost" className="w-full justify-between px-3 text-sm">
          <span className="flex items-center gap-2">
            <AlignLeft className="size-4" aria-hidden="true" />
            Description
          </span>
          <ChevronDown className={isOpen ? 'size-4 rotate-180' : 'size-4'} aria-hidden="true" />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="space-y-2 px-3 pb-3">
        <label htmlFor={descriptionId} className="sr-only">
          Workflow description
        </label>
        <Textarea
          id={descriptionId}
          value={description}
          onChange={handleDescriptionChange}
          placeholder="Describe what this workflow does and why it exists…"
          className="min-h-36 max-h-80 resize-y"
        />
        <p className="text-xs text-muted-foreground">Saved with Save Workflow.</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
