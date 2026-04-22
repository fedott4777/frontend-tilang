'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ViolationTable from '@/components/Dashboard/ViolationTable';
import ViolationForm from '@/components/Dashboard/ViolationForm';
import { Violation } from '@/types/violation';
import { Plus } from 'lucide-react';

export default function ViolationsPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Violation | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (v: Violation) => { setSelected(v); setOpen(true); };
  const handleSuccess = () => { setOpen(false); setSelected(null); setRefreshKey(k => k + 1); };
  const handleAddNew = () => { setSelected(null); setOpen(true); };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold tracking-tight">Data Pelanggaran</h2>
        <Button onClick={handleAddNew}>
          <Plus className="mr-2 h-4 w-4" /> Tambah Pelanggaran
        </Button>
      </div>
      <ViolationTable onEdit={handleEdit} key={refreshKey} />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>{selected ? 'Edit Pelanggaran' : 'Tambah Pelanggaran'}</DialogTitle>
          </DialogHeader>
          <ViolationForm
            violation={selected}
            onSuccess={handleSuccess}
            onClose={() => { setOpen(false); setSelected(null); }}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}