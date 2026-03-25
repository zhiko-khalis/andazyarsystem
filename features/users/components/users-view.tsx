'use client'

import { useState } from 'react'
import { UserPlus, Users, MoreHorizontal, Pencil, PowerOff } from 'lucide-react'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { PageShell } from '@/components/shared/page-shell'
import { EmptyState } from '@/components/shared/empty-state'
import { UserDialog } from './user-dialog'
import { usersQueryClient } from '../services/users.client'
import { ROLE_PERMISSIONS } from '../types/user.types'
import type { AppUser, UserFormData } from '../types/user.types'
import { cn } from '@/lib/utils'

function SkeletonRow() {
  return (
    <TableRow>
      {Array.from({ length: 5 }).map((_, i) => (
        <TableCell key={i}><div className="h-4 w-full animate-pulse rounded bg-muted" /></TableCell>
      ))}
    </TableRow>
  )
}

function RoleBadge({ role }: { role: AppUser['role'] }) {
  const perm = ROLE_PERMISSIONS[role]
  return (
    <span className={cn('inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold', perm.color)}>
      {perm.label}
    </span>
  )
}

export function UsersView() {
  const [isOpen, setIsOpen]     = useState(false)
  const [selected, setSelected] = useState<AppUser | null>(null)

  const { data: users = [], isLoading } = usersQueryClient.useUsers()
  const createMutation = usersQueryClient.useCreateUser()
  const updateMutation = usersQueryClient.useUpdateUser()

  function handleEdit(u: AppUser) { setSelected(u); setIsOpen(true) }
  function handleClose() { setIsOpen(false); setSelected(null) }

  function handleSave(data: UserFormData) {
    if (selected) {
      updateMutation.mutate({ id: selected.id, data: { name: data.name, role: data.role } }, { onSuccess: handleClose })
    } else {
      createMutation.mutate(data, { onSuccess: handleClose })
    }
  }

  function handleToggleActive(u: AppUser) {
    updateMutation.mutate({ id: u.id, data: { isActive: !u.isActive } })
  }

  const isSaving = createMutation.isPending || updateMutation.isPending

  return (
    <PageShell
      title="User Management"
      subtitle={`${users.length} user${users.length !== 1 ? 's' : ''}`}
      backHref="/"
      actions={
        <Button onClick={() => setIsOpen(true)} size="sm">
          <UserPlus className="mr-2 h-4 w-4" /> Add User
        </Button>
      }
    >
      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="w-[60px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => <SkeletonRow key={i} />)
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6}>
                  <EmptyState icon={Users} title="No users yet" description="Add the first user to your system" />
                </TableCell>
              </TableRow>
            ) : (
              users.map((u) => (
                <TableRow key={u.id} className={!u.isActive ? 'opacity-50' : undefined}>
                  <TableCell className="font-medium">{u.name}</TableCell>
                  <TableCell className="text-muted-foreground">{u.email}</TableCell>
                  <TableCell><RoleBadge role={u.role} /></TableCell>
                  <TableCell>
                    <Badge variant={u.isActive ? 'success' : 'danger'}>
                      {u.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(u.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(u)}>
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleToggleActive(u)}
                          className={u.isActive ? 'text-destructive' : ''}
                        >
                          <PowerOff className="mr-2 h-4 w-4" />
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <UserDialog
        open={isOpen}
        user={selected}
        isSaving={isSaving}
        onClose={handleClose}
        onSave={handleSave}
      />
    </PageShell>
  )
}
