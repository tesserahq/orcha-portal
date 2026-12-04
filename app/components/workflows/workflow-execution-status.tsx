import type { WorkflowType } from '@/resources/queries/workflows/workflow.type'
import { TooltipPortal } from '@radix-ui/react-tooltip'
import { cn } from '@shadcn/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@shadcn/ui/tooltip'
import { CircleCheck, CircleDashed, CircleHelp, CircleX, LoaderCircle } from 'lucide-react'
import { DateTime } from 'tessera-ui/components'

type WorkflowExecutionStatusProps = {
  workflow: Pick<
    WorkflowType,
    'is_active' | 'last_execution_time' | 'execution_status' | 'execution_status_message'
  >
}

const getExecutionAppearance = (status?: string) => {
  switch (status?.toLowerCase()) {
    case 'completed':
    case 'success':
      return {
        label: 'Succeeded',
        Icon: CircleCheck,
        className: 'text-emerald-700 dark:text-emerald-400',
      }
    case 'error':
    case 'failed':
      return { label: 'Failed', Icon: CircleX, className: 'text-destructive' }
    case 'running':
    case 'in_progress':
      return {
        label: 'Running',
        Icon: LoaderCircle,
        className: 'text-amber-800 dark:text-amber-400',
      }
    default:
      return { label: 'Unknown', Icon: CircleHelp, className: 'text-muted-foreground' }
  }
}

export const WorkflowExecutionStatus = ({ workflow }: WorkflowExecutionStatusProps) => {
  if (!workflow.is_active) return null

  const message = workflow.execution_status_message?.trim()
  const lastExecutionTime = workflow.last_execution_time?.trim()
  // API timestamps without an offset are UTC. Pass a Date so the shared
  // formatter also handles explicit offsets without appending another Z.
  const executionDate = lastExecutionTime
    ? new Date(
        /(?:Z|[+-]\d{2}:?\d{2})$/i.test(lastExecutionTime)
          ? lastExecutionTime
          : `${lastExecutionTime}Z`
      )
    : null
  const hasExecutionTime = executionDate && !Number.isNaN(executionDate.getTime())
  const hasExecution = !!(workflow.execution_status || lastExecutionTime || message)

  if (!hasExecution) {
    return (
      <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <CircleDashed className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Never run</span>
      </div>
    )
  }

  const { label, Icon, className } = getExecutionAppearance(workflow.execution_status)
  const details = message || 'No execution details available.'

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <TooltipProvider delayDuration={100}>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              className={cn(
                `inline-flex items-center gap-1.5 rounded-sm focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`,
                className
              )}
              aria-label={`Last run: ${label}. ${details}`}>
              <Icon className="size-3.5 shrink-0" aria-hidden="true" />
              <span>Last run: {label}</span>
            </button>
          </TooltipTrigger>
          <TooltipPortal>
            <TooltipContent side="top" className="max-w-xs whitespace-pre-wrap wrap-break-word">
              {details}
            </TooltipContent>
          </TooltipPortal>
        </Tooltip>
      </TooltipProvider>
      {hasExecutionTime ? (
        <DateTime date={executionDate} tooltipSide="top" />
      ) : (
        <span>Time unavailable</span>
      )}
    </div>
  )
}
