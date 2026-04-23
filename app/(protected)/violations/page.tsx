'use client';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ViolationTable from '@/components/Dashboard/ViolationTable';
import ViolationForm from '@/components/Dashboard/ViolationForm';
import { Violation } from '@/types/violation';
import { Plus, Gavel } from 'lucide-react';

export default function ViolationsPage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Violation | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (v: Violation) => { setSelected(v); setOpen(true); };
  const handleSuccess = () => { setOpen(false); setSelected(null); setRefreshKey(k => k + 1); };
  const handleAddNew = () => { setSelected(null); setOpen(true); };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="bg-slate-900 p-4 rounded-2xl shadow-lg shadow-slate-200">
            <Gavel className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Data Pelanggaran</h2>
            <p className="text-slate-400 text-sm font-medium">Manajemen database tilang elektronik</p>
          </div>
        </div>
        <button
          onClick={handleAddNew}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus className="h-5 w-5" />
          Tambah Data Baru
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden py-4">
        <ViolationTable onEdit={handleEdit} key={refreshKey} />
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[700px] rounded-[2rem] border-none shadow-2xl p-0 overflow-hidden">
          <div className="bg-slate-900 p-6 text-white flex items-center gap-3">
             <Plus className="h-6 w-6 text-blue-400" />
             <DialogTitle className="text-xl font-bold">
               {selected ? 'Perbarui Data Pelanggaran' : 'Input Pelanggaran Baru'}
             </DialogTitle>
          </div>
          <div className="p-8">
            <ViolationForm
              violation={selected}
              onSuccess={handleSuccess}
              onClose={() => { setOpen(false); setSelected(null); }}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}