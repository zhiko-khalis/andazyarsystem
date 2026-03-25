import { DashboardHeader, DashboardGrid } from '@/features/dashboard'

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#0e1117] p-8">
      <DashboardHeader />
      <DashboardGrid />
    </main>
  )
}
