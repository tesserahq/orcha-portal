interface Props {
  types?: string[]
}

export const WorkflowTriggerSummary = ({ types = [] }: Props) => {
  if (types.length === 0) return null
  return (
    <p className="text-xs text-muted-foreground break-all">
      {types.length} {types.length === 1 ? 'event' : 'events'}: {types.join(', ')}
    </p>
  )
}
