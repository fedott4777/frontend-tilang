'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { User } from '@/types/user';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { toast } from 'sonner';

export default function UserTable({ onEdit }: { onEdit: (u: User) => void }) {
  const [users, setUsers] = useState<User[]>([]);

  const fetchData = async () => {
    try {
      const res = await api.get('/users');
      const data = Array.isArray(res.data) ? res.data : res.data?.data ?? [];
      setUsers(data);
    } catch { toast.error('Gagal memuat data'); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Yakin hapus petugas ini?')) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success('Petugas dihapus');
      fetchData();
    } catch { toast.error('Gagal menghapus'); }
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No</TableHead>
            <TableHead>Nama</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Jumlah Tilang</TableHead>
            <TableHead className="text-right">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                Belum ada data petugas
              </TableCell>
            </TableRow>
          ) : users.map((u, i) => (
            <TableRow key={u.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell className="font-medium">{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                  u.role === 'admin' ? 'text-purple-600 bg-purple-50' : 'text-blue-600 bg-blue-50'
                }`}>{u.role}</span>
              </TableCell>
              <TableCell>{u.violations_count ?? 0} kasus</TableCell>
              <TableCell className="text-right space-x-2">
                <Button variant="outline" size="sm" onClick={() => onEdit(u)}>Edit</Button>
                <Button variant="destructive" size="sm" onClick={() => u.id && handleDelete(u.id)}>Hapus</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}