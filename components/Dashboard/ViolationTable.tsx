'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Violation } from '@/types/violation';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

export default function ViolationTable({ onEdit }: { onEdit: (v: Violation) => void }) {
  const [violations, setViolations] = useState<Violation[]>([]);

  const fetchData = async () => {
    try {
      const res = await api.get('/violations');
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setViolations(data);
    } catch { toast.error('Gagal memuat data'); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin hapus?')) return;
    try {
      await api.delete(`/violations/${id}`);
      toast.success('Data dihapus');
      fetchData();
    } catch { toast.error('Gagal menghapus'); }
  };

  useEffect(() => { fetchData(); }, []);

  const statusColor = (s: string) =>
    s === 'lunas' ? 'text-green-600 bg-green-50' :
    s === 'banding' ? 'text-yellow-600 bg-yellow-50' :
    'text-red-600 bg-red-50';

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No</TableHead>
            <TableHead>Nama Pelanggar</TableHead>
            <TableHead>No Polisi</TableHead>
            <TableHead>Pelanggaran</TableHead>
            <TableHead>Denda</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Petugas</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {violations.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                Belum ada data pelanggaran
              </TableCell>
            </TableRow>
          ) : violations.map((v, i) => (
            <TableRow key={v.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell className="font-medium">{v.nama_pelanggar}</TableCell>
              <TableCell>{v.no_polisi}</TableCell>
              <TableCell>{v.jenis_pelanggaran?.replace(/_/g, ' ')}</TableCell>
              <TableCell>Rp {Number(v.denda).toLocaleString('id-ID')}</TableCell>
              <TableCell>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor(v.status)}`}>
                  {v.status}
                </span>
              </TableCell>
              <TableCell>{v.user?.name}</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => onEdit(v)}>Edit</Button>
                <Button variant="destructive" size="sm" onClick={() => v.id && handleDelete(v.id)}>Hapus</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}