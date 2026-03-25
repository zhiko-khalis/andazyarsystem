'use client'

import { useState, useMemo } from 'react'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageShell } from '@/components/shared/page-shell'
import { CustomerTable } from './customer-table'
import { CustomerDialog } from './customer-dialog'
import { customerQueryClient } from '../services/customer.client'
import type { Customer, CustomerFormData } from '../types/customer.types'

export function CustomersView() {
  const [search, setSearch]           = useState('')
  const [isOpen, setIsOpen]           = useState(false)
  const [selected, setSelected]       = useState<Customer | null>(null)

  const { data: customers = [], isLoading } = customerQueryClient.useCustomers()
  const createMutation = customerQueryClient.useCreateCustomer()
  const updateMutation = customerQueryClient.useUpdateCustomer()

  const filtered = useMemo(() => {
    const t = search.toLowerCase().trim()
    if (!t) return customers
    return customers.filter(
      (c) =>
        c.name.toLowerCase().includes(t) ||
        (c.phone ?? '').toLowerCase().includes(t) ||
        (c.email ?? '').toLowerCase().includes(t),
    )
  }, [customers, search])

  function handleEdit(c: Customer) { setSelected(c); setIsOpen(true) }
  function handleClose() { setIsOpen(false); setSelected(null) }

  function handleSave(data: CustomerFormData) {
    if (selected) {
      updateMutation.mutate({ id: selected.id, data }, { onSuccess: handleClose })
    } else {
      createMutation.mutate(data, { onSuccess: handleClose })
    }
  }

  const isSaving = createMutation.isPending || updateMutation.isPending

  return (
    <PageShell
      title="Customer Accounts"
      subtitle={isLoading ? '…' : `${filtered.length} customer${filtered.length !== 1 ? 's' : ''}`}
      actions={
        <Button onClick={() => setIsOpen(true)} size="sm">
          <UserPlus className="mr-2 h-4 w-4" /> Add Customer
        </Button>
      }
    >
      <Input
        placeholder="Search by name, phone, or email…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-sm"
      />
      <CustomerTable customers={filtered} isLoading={isLoading} onEdit={handleEdit} />
      <CustomerDialog
        open={isOpen}
        customer={selected}
        isSaving={isSaving}
        onClose={handleClose}
        onSave={handleSave}
      />
    </PageShell>
  )
}
