'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import UserTable from '@/components/Dashboard/UserTable';
import UserForm from '@/components/Dashboard/UserForm';
import { User } from '@/types/user';
import { Plus } from 'lucide-react';

export default function UsersPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<User | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (u: User) => { setSelected(u); setOpen(true); };
  const handleSuccess = () => { setOpen(false); setSelected(null); setRefreshKey(k => k + 1); };
  const handleAddNew = () => { setSelected(null); setOpen(true); };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold tracking-tight">Data Petugas</h2>
        <Button onClick={handleAddNew}>
          <Plus className="mr-2 h-4 w-4" /> Tambah Petugas
        </Button>
      </div>
      <UserTable onEdit={handleEdit} key={refreshKey} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{selected ? 'Edit Petugas' : 'Tambah Petugas'}</DialogTitle>
          </DialogHeader>
          <UserForm
            user={selected}
            onSuccess={handleSuccess}
            onClose={() => { setOpen(false); setSelected(null); }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}