'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { UserForm } from './user-form'
import type { AppUser, UserFormData } from '../types/user.types'

interface UserDialogProps {
  open:     boolean
  user:     AppUser | null
  isSaving: boolean
  onClose:  () => void
  onSave:   (data: UserFormData) => void
}

export function UserDialog({ open, user, isSaving, onClose, onSave }: UserDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{user ? 'Edit User' : 'Add User'}</DialogTitle>
        </DialogHeader>
        <UserForm user={user} isSaving={isSaving} onSave={onSave} onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}
