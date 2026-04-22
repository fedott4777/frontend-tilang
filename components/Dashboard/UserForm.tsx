'use client';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import api from '@/lib/api';
import { User } from '@/types/user';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

const schema = z.object({
  name:     z.string().min(1, 'Nama wajib diisi'),
  email:    z.string().email('Email tidak valid'),
  password: z.string().optional(),
  role:     z.enum(['admin', 'petugas']),
});

type FormValues = z.infer<typeof schema>;

export default function UserForm({
  user, onSuccess, onClose
}: { user?: User | null; onSuccess: () => void; onClose: () => void; }) {
  const [loading, setLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', role: 'petugas' },
  });

  useEffect(() => {
    if (user) form.reset({ name: user.name, email: user.email, role: user.role, password: '' });
    else form.reset({ name: '', email: '', password: '', role: 'petugas' });
  }, [user]);

  const onSubmit = async (values: FormValues) => {
    setLoading(true);
    try {
      if (user?.id) {
        await api.put(`/users/${user.id}`, values);
        toast.success('Petugas berhasil diupdate');
      } else {
        await api.post('/users', values);
        toast.success('Petugas berhasil ditambahkan');
      }
      onSuccess();
    } catch { toast.error('Gagal menyimpan. Email mungkin sudah digunakan.'); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1">
        <Label>Nama</Label>
        <Input {...form.register('name')} />
        {form.formState.errors.name && <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>}
      </div>
      <div className="space-y-1">
        <Label>Email</Label>
        <Input type="email" {...form.register('email')} />
        {form.formState.errors.email && <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>}
      </div>
      <div className="space-y-1">
        <Label>{user ? 'Password (kosongkan jika tidak diganti)' : 'Password'}</Label>
        <Input type="password" {...form.register('password')} />
      </div>
      <div className="space-y-1">
        <Label>Role</Label>
        <select className="w-full border rounded px-3 py-2 text-sm" {...form.register('role')}>
          <option value="petugas">Petugas</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="outline" onClick={onClose} disabled={loading}>Batal</Button>
        <Button type="submit" disabled={loading}>
          {loading ? 'Menyimpan...' : user ? 'Update' : 'Simpan'}
        </Button>
      </div>
    </form>
  );
}