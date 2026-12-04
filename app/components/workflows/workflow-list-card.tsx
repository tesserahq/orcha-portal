import type { WorkflowType } from '@/resources/queries/workflows/workflow.type'
import { Badge } from '@shadcn/ui/badge'
import { Card, CardContent } from '@shadcn/ui/card'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { DateTime } from 'tessera-ui/components'
import { WorkflowCreatedBy } from './workflow-created-by'
import { WorkflowExecutionStatus } from './workflow-execution-status'
import { WorkflowTriggerSummary } from './workflow-trigger-summary'

interface Props {
  workflow: WorkflowType
  children: ReactNode
}

export const WorkflowListCard = ({ workflow, children }: Props) => (
  <Card
    className="mb-2.5 overflow-hidden rounded-lg bg-card text-card-foreground shadow-card
      transition-shadow duration-200">
    <CardContent
      className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-3 p-4
        sm:grid-cols-[minmax(0,1fr)_11rem_auto] sm:items-center sm:gap-x-6">
      <div className="min-w-0 space-y-2">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            to={`/workflows/${workflow.id}`}
            title={workflow.name}
            className="min-w-0 truncate text-base font-medium hover:text-primary hover:underline">
            {workflow.name}
          </Link>
          {workflow.is_active && <Badge className="shrink-0">Active</Badge>}
        </div>
        <WorkflowTriggerSummary types={workflow.trigger_event_types} />
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          <WorkflowCreatedBy
            creator={workflow.created_by}
            label=""
            className="max-w-full"
            textClassName="text-xs text-muted-foreground"
          />
          {workflow.created_by && workflow.created_at && <span aria-hidden="true">·</span>}
          {workflow.created_at && (
            <div className="flex items-center gap-1">
              <span>Created</span>
              <DateTime date={workflow.created_at} formatStr="MMM d, yyyy" tooltipSide="top" />
            </div>
          )}
        </div>
      </div>
      {workflow.is_active && (
        <div className="col-start-1 row-start-2 min-w-0 sm:col-start-2 sm:row-start-1">
          <WorkflowExecutionStatus workflow={workflow} />
        </div>
      )}
      <div className="col-start-2 row-start-1 flex justify-end sm:col-start-3">{children}</div>
    </CardContent>
  </Card>
)
