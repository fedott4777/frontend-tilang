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

const schema = z.object({
  user_id:           z.string().min(1, 'Pilih petugas'),
  nama_pelanggar:    z.string().min(1, 'Nama wajib diisi'),
  nik:               z.string().length(16, 'NIK harus 16 digit'),
  no_polisi:         z.string().min(1, 'No polisi wajib diisi'),
  jenis_kendaraan:   z.enum(['motor', 'mobil']),
  jenis_pelanggaran: z.enum(['tidak_pakai_helm', 'helm_tidak_standar']),
  tanggal_kejadian:  z.string().min(1, 'Tanggal wajib diisi'),
  lokasi:            z.string().min(1, 'Lokasi wajib diisi'),
  denda:             z.string().min(1, 'Denda wajib diisi'),
  status:            z.enum(['proses', 'lunas', 'banding']),
  keterangan:        z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ViolationForm({
  violation, onSuccess, onClose
}: { violation?: Violation | null; onSuccess: () => void; onClose: () => void; }) {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [foto, setFoto] = useState<File | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      user_id: '', nama_pelanggar: '', nik: '', no_polisi: '',
      jenis_kendaraan: 'motor', jenis_pelanggaran: 'tidak_pakai_helm',
      tanggal_kejadian: '', lokasi: '', denda: '',
      status: 'proses', keterangan: '',
    },
  });

  useEffect(() => {
    api.get('/users').then((res) => {
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setUsers(data);
    });
    if (violation) {
      form.reset({
        user_id:           String(violation.user_id),
        nama_pelanggar:    violation.nama_pelanggar,
        nik:               violation.nik,
        no_polisi:         violation.no_polisi,
        jenis_kendaraan:   violation.jenis_kendaraan,
        jenis_pelanggaran: violation.jenis_pelanggaran,
        tanggal_kejadian:  violation.tanggal_kejadian,
        lokasi:            violation.lokasi,
        denda:             String(violation.denda),
        status:            violation.status,
        keterangan:        violation.keterangan ?? '',
      });
    }
  }, [violation]);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([k, v]) => formData.append(k, v ?? ''));
      if (foto) formData.append('foto_bukti', foto);
      if (violation?.id) {
        await api.post(`/violations/${violation.id}?_method=PUT`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Data berhasil diupdate');
      } else {
        await api.post('/violations', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Data berhasil ditambahkan');
      }
      onSuccess();
    } catch { toast.error('Gagal menyimpan data'); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 space-y-1">
          <Label>Petugas</Label>
          <select className="w-full border rounded px-3 py-2 text-sm" {...form.register('user_id')}>
            <option value="">-- Pilih Petugas --</option>
            {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </select>
          {form.formState.errors.user_id && <p className="text-xs text-destructive">{form.formState.errors.user_id.message}</p>}
        </div>
        <div className="space-y-1">
          <Label>Nama Pelanggar</Label>
          <Input {...form.register('nama_pelanggar')} />
          {form.formState.errors.nama_pelanggar && <p className="text-xs text-destructive">{form.formState.errors.nama_pelanggar.message}</p>}
        </div>
        <div className="space-y-1">
          <Label>NIK (16 digit)</Label>
          <Input maxLength={16} {...form.register('nik')} />
          {form.formState.errors.nik && <p className="text-xs text-destructive">{form.formState.errors.nik.message}</p>}
        </div>
        <div className="space-y-1">
          <Label>No Polisi</Label>
          <Input {...form.register('no_polisi')} />
        </div>
        <div className="space-y-1">
          <Label>Jenis Kendaraan</Label>
          <select className="w-full border rounded px-3 py-2 text-sm" {...form.register('jenis_kendaraan')}>
            <option value="motor">Motor</option>
            <option value="mobil">Mobil</option>
          </select>
        </div>
        <div className="col-span-2 space-y-1">
          <Label>Jenis Pelanggaran</Label>
          <select className="w-full border rounded px-3 py-2 text-sm" {...form.register('jenis_pelanggaran')}>
            <option value="tidak_pakai_helm">Tidak Pakai Helm</option>
            <option value="helm_tidak_standar">Helm Tidak Standar</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label>Tanggal Kejadian</Label>
          <Input type="date" {...form.register('tanggal_kejadian')} />
        </div>
        <div className="space-y-1">
          <Label>Denda (Rp)</Label>
          <Input type="number" {...form.register('denda')} />
        </div>
        <div className="col-span-2 space-y-1">
          <Label>Lokasi</Label>
          <Input {...form.register('lokasi')} />
        </div>
        <div className="space-y-1">
          <Label>Status</Label>
          <select className="w-full border rounded px-3 py-2 text-sm" {...form.register('status')}>
            <option value="proses">Proses</option>
            <option value="lunas">Lunas</option>
            <option value="banding">Banding</option>
          </select>
        </div>
        <div className="space-y-1">
          <Label>Foto Bukti (opsional)</Label>
          <Input type="file" accept="image/*" onChange={(e) => setFoto(e.target.files?.[0] ?? null)} />
        </div>
        <div className="col-span-2 space-y-1">
          <Label>Keterangan</Label>
          <Input {...form.register('keterangan')} />
        </div>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>Batal</Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Menyimpan...' : violation ? 'Update' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}