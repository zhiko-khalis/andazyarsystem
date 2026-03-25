'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import type { Customer, CustomerFormData, CustomerFormErrors } from '../types/customer.types'

interface CustomerFormProps {
  customer: Customer | null
  isSaving: boolean
  onSave: (data: CustomerFormData) => void
  onClose: () => void
}

const EMPTY: CustomerFormData = { name: '', phone: '', email: '', address: '' }

function validate(d: CustomerFormData): CustomerFormErrors {
  const e: CustomerFormErrors = {}
  if (!d.name.trim()) e.name = 'Name is required'
  return e
}

export function CustomerForm({ customer, isSaving, onSave, onClose }: CustomerFormProps) {
  const [form, setForm] = useState<CustomerFormData>(EMPTY)
  const [errors, setErrors] = useState<CustomerFormErrors>({})

  useEffect(() => {
    setForm(
      customer
        ? { name: customer.name, phone: customer.phone ?? '', email: customer.email ?? '', address: customer.address ?? '' }
        : EMPTY,
    )
    setErrors({})
  }, [customer])

  function set(key: keyof CustomerFormData, val: string) {
    setForm((prev) => ({ ...prev, [key]: val }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label>Name *</Label>
        <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Customer name" />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>
      <div className="space-y-1.5">
        <Label>Phone</Label>
        <Input value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+1 234 567 8900" />
      </div>
      <div className="space-y-1.5">
        <Label>Email</Label>
        <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="customer@email.com" />
      </div>
      <div className="space-y-1.5">
        <Label>Address</Label>
        <Input value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="Street, City" />
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1" disabled={isSaving}>Cancel</Button>
        <Button type="submit" className="flex-1" disabled={isSaving}>
          {isSaving ? 'Saving…' : customer ? 'Update' : 'Add Customer'}
        </Button>
      </div>
    </form>
  )
}
