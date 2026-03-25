'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { CustomerForm } from './customer-form'
import type { Customer, CustomerFormData } from '../types/customer.types'

interface CustomerDialogProps {
  open:     boolean
  customer: Customer | null
  isSaving: boolean
  onClose:  () => void
  onSave:   (data: CustomerFormData) => void
}

export function CustomerDialog({ open, customer, isSaving, onClose, onSave }: CustomerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{customer ? 'Edit Customer' : 'Add Customer'}</DialogTitle>
        </DialogHeader>
        <CustomerForm customer={customer} isSaving={isSaving} onSave={onSave} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}
