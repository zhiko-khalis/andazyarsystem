'use client'

import { useState } from 'react'
import { ArrowLeft, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { FinanceSummaryCards } from './finance-summary'
import { TransactionTable } from './transaction-table'
import { ExpenseForm } from './expense-form'
import { financeQueryClient } from '../services/finance.client'

export function FinanceView() {
  const [isExpenseOpen, setIsExpenseOpen] = useState(false)
  const { data: summary, isLoading: summaryLoading } = financeQueryClient.useSummary()
  const { data: transactions = [], isLoading: txnLoading } = financeQueryClient.useTransactions()

  return (
    <div className="min-h-screen bg-[#0e1117] p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild className="text-white/40 hover:text-white">
            <Link href="/"><ArrowLeft className="h-5 w-5" /></Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white">Finance & Accounting</h1>
            <p className="text-sm text-white/40">{transactions.length} transaction{transactions.length !== 1 ? 's' : ''} recorded</p>
          </div>
          <Button
            onClick={() => setIsExpenseOpen(true)}
            variant="outline"
            className="border-white/10 text-white/70 hover:bg-white/5 hover:text-white"
          >
            <Plus className="mr-2 h-4 w-4" /> Add Expense
          </Button>
        </div>

        {/* Summary cards */}
        <FinanceSummaryCards summary={summary} isLoading={summaryLoading} />

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { label: 'Expenses',   href: '/expenses',    color: 'bg-red-500/10   border-red-500/20   text-red-400' },
            { label: 'Profit / Loss', href: '/profit-loss', color: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' },
            { label: 'Point of Sale', href: '/pos',      color: 'bg-teal-500/10  border-teal-500/20  text-teal-400' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-center rounded-xl border px-4 py-3 text-sm font-semibold transition-all hover:brightness-125 ${item.color}`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Transactions */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-white/60 uppercase tracking-widest">
            Recent Transactions
          </h2>
          <TransactionTable transactions={transactions} isLoading={txnLoading} limit={20} />
        </div>
      </div>

      <ExpenseForm open={isExpenseOpen} onClose={() => setIsExpenseOpen(false)} />
    </div>
  )
}
