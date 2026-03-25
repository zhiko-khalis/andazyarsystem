import Link from 'next/link'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DashboardCardProps {
  title: string
  icon: LucideIcon
  colorClass: string
  route: string
}

export function DashboardCard({ title, icon: Icon, colorClass, route }: DashboardCardProps) {
  return (
    <Link href={route} className="block">
      <div
        className={cn(
          'flex flex-col items-center justify-center gap-3 p-5',
          'rounded-xl cursor-pointer text-white w-full aspect-square',
          'transition-all duration-200 hover:scale-[1.04] hover:shadow-2xl',
          'shadow-md',
          colorClass,
        )}
      >
        <Icon size={36} strokeWidth={1.5} className="shrink-0" />
        <span className="text-sm font-semibold text-center leading-tight">{title}</span>
      </div>
    </Link>
  )
}
