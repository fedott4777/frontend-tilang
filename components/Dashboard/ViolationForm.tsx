'use client';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '@/lib/api';
import { Violation } from '@/types/violation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Camera, Save, X } from 'lucide-react';

const schema = z.object({
  nama_pelanggar: z.string().min(1, 'Nama wajib diisi'),
  no_polisi: z.string().min(1, 'No polisi wajib diisi'),
  jenis_pelanggaran: z.enum(['tidak_pakai_helm', 'helm_tidak_standar']),
  tanggal_kejadian: z.string().min(1, 'Tanggal wajib diisi'),
  lokasi: z.string().min(1, 'Lokasi wajib diisi'),
  denda: z.string().min(1, 'Denda wajib diisi'),
  status: z.enum(['proses', 'lunas', 'banding']),
});

type FormValues = z.infer<typeof schema>;

export default function ViolationForm({ violation, onSuccess, onClose }: any) {
  const [loading, setLoading] = useState(false);
  const [foto, setFoto] = useState<File | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      nama_pelanggar: '', no_polisi: '', jenis_pelanggaran: 'tidak_pakai_helm',
      tanggal_kejadian: '', lokasi: '', denda: '', status: 'proses',
    },
  });

  useEffect(() => {
    if (violation) form.reset({ ...violation, denda: String(violation.denda), tanggal_kejadian: violation.tanggal_kejadian.substring(0, 10) });
  }, [violation]);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([k, v]) => formData.append(k, v));
      if (foto) formData.append('foto_bukti', foto);
      if (violation?.id) formData.append('_method', 'PUT');

      const url = violation?.id ? `/violations/${violation.id}` : '/violations';
      await api.post(url, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      
      toast.success('Data tersimpan aman!');
      onSuccess();
    } catch (err) {
      toast.error('Gagal menyimpan data.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Nama Lengkap</Label>
          <Input {...form.register('nama_pelanggar')} className="rounded-xl border-slate-200 focus:ring-blue-500/20" placeholder="Contoh: Budi Santoso" />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Nomor Polisi</Label>
          <Input {...form.register('no_polisi')} className="rounded-xl font-mono uppercase" placeholder="B 1234 ABC" />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Jenis Pelanggaran</Label>
          <select {...form.register('jenis_pelanggaran')} className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all">
            <option value="tidak_pakai_helm">Tidak Pakai Helm</option>
            <option value="helm_tidak_standar">Helm Tidak Standar</option>
          </select>
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Denda (IDR)</Label>
          <Input type="number" {...form.register('denda')} className="rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Tanggal</Label>
          <Input type="date" {...form.register('tanggal_kejadian')} className="rounded-xl" />
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Status</Label>
          <select {...form.register('status')} className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm">
            <option value="proses">Sedang Proses</option>
            <option value="lunas">Sudah Lunas</option>
            <option value="banding">Banding</option>
          </select>
        </div>
        <div className="md:col-span-2 space-y-2">
          <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Lokasi Kejadian</Label>
          <Input {...form.register('lokasi')} className="rounded-xl" placeholder="Jl. Raya Merdeka No. 10" />
        </div>
        <div className="md:col-span-2">
           <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Unggah Bukti Foto</Label>
           <div className="mt-2 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-6 hover:bg-slate-50 transition-colors cursor-pointer group relative">
             <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => setFoto(e.target.files?.[0] || null)} />
             <div className="text-center">
               <Camera className="h-8 w-8 text-slate-300 mx-auto group-hover:text-blue-500 transition-colors" />
               <p className="text-xs text-slate-400 mt-2">{foto ? foto.name : 'Klik atau seret foto bukti di sini'}</p>
             </div>
           </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
        <Button type="button" variant="ghost" onClick={onClose} className="rounded-xl font-bold">Batal</Button>
        <Button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 font-bold shadow-lg shadow-blue-200">
          <Save className="h-4 w-4 mr-2" />
          {loading ? 'Menyimpan...' : 'Simpan Data'}
        </Button>
      </div>
    </form>
  );
}