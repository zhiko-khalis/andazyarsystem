import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <Icon className="h-12 w-12 text-muted-foreground/30" />
      <div>
        <p className="font-medium text-muted-foreground">{title}</p>
        {description && <p className="mt-1 text-sm text-muted-foreground/60">{description}</p>}
      </div>
      {action}
    </div>
  )
}
