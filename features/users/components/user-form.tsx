'use client'

import { useState, useEffect } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import type { AppUser, UserFormData, UserFormErrors, UserRole } from '../types/user.types'

interface UserFormProps {
  user:     AppUser | null
  isSaving: boolean
  onSave:   (data: UserFormData) => void
  onClose:  () => void
}

const EMPTY: UserFormData = { name: '', email: '', role: 'STAFF' }

function validate(d: UserFormData): UserFormErrors {
  const e: UserFormErrors = {}
  if (!d.name.trim())  e.name  = 'Name is required'
  if (!d.email.trim()) e.email = 'Email is required'
  return e
}

export function UserForm({ user, isSaving, onSave, onClose }: UserFormProps) {
  const [form, setForm]     = useState<UserFormData>(EMPTY)
  const [errors, setErrors] = useState<UserFormErrors>({})

  useEffect(() => {
    setForm(user ? { name: user.name, email: user.email, role: user.role } : EMPTY)
    setErrors({})
  }, [user])

  function set<K extends keyof UserFormData>(key: K, val: UserFormData[K]) {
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
        <Label>Full Name *</Label>
        <Input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="John Doe" />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>
      <div className="space-y-1.5">
        <Label>Email *</Label>
        <Input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="john@example.com" disabled={!!user} />
        {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
        {user && <p className="text-xs text-muted-foreground">Email cannot be changed after creation</p>}
      </div>
      <div className="space-y-1.5">
        <Label>Role *</Label>
        <Select value={form.role} onValueChange={(v) => set('role', v as UserRole)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ADMIN">Admin — full access</SelectItem>
            <SelectItem value="STAFF">Staff — limited access</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1" disabled={isSaving}>Cancel</Button>
        <Button type="submit" className="flex-1" disabled={isSaving}>
          {isSaving ? 'Saving…' : user ? 'Update User' : 'Add User'}
        </Button>
      </div>
    </form>
  )
}
